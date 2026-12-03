const assert = require('node:assert/strict')
const { existsSync, readdirSync, readFileSync } = require('node:fs')
const path = require('node:path')
const test = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(entryPath) : [entryPath]
  })
}

function walkDirectories(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory()) return []
    const entryPath = path.join(directory, entry.name)
    return [entryPath, ...walkDirectories(entryPath)]
  })
}

const sourceFiles = walk(sourceRoot)
const styleFiles = sourceFiles.filter((file) =>
  /\.(?:css|scss|sass)$/i.test(file)
)
const codeFiles = sourceFiles.filter((file) =>
  /\.(?:ts|tsx|js|jsx)$/i.test(file)
)

test('shared components are not restyled through parent component selectors', () => {
  const forbiddenSelectors = [
    [
      'Components/Molecules/ActionConfirmationModal/ActionConfirmationModal.style.scss',
      /\.button\b/
    ],
    [
      'Components/Molecules/AvatarUploadField/AvatarUploadField.style.scss',
      /\.(?:button|input)\b/
    ],
    [
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.style.scss',
      /\.(?:input|select)\b|\bbutton\s*\{/
    ],
    [
      'Components/Molecules/PaginatedListControls/PaginatedListControls.style.scss',
      /\.input\b/
    ],
    [
      'Components/Molecules/SocialPreviewPanel/SocialPreviewPanel.style.scss',
      /\.(?:button|social-panel)\b/
    ],
    ['Components/Organisms/AccountMenu/AccountMenu.style.scss', /\.button\b/],
    [
      'Components/Organisms/FloatingNavigationBar/FloatingNavigationBar.style.scss',
      /\.button\b/
    ],
    [
      'Components/Organisms/AuthFormPanel/AuthFormPanel.style.scss',
      /\.button\b/
    ],
    [
      'Components/Organisms/NotificationsMenu/NotificationsMenu.style.scss',
      /\.button\b/
    ],
    [
      'Components/Organisms/ProfileSettingsModal/ProfileSettingsModal.style.scss',
      /\.button\b/
    ],
    [
      'Components/Organisms/RichTextEditor/RichTextEditor.style.scss',
      /\.input\b/
    ],
    [
      'Components/Organisms/RichTextToolbar/RichTextToolbar.style.scss',
      /\.select\b/
    ],
    [
      'Components/Templates/AuthenticatedPageTemplate/AuthenticatedPageTemplate.style.scss',
      /\.request-state\b/
    ],
    [
      'Components/Templates/EntityFormPageLayout/EntityFormPageLayout.style.scss',
      /\.button\b/
    ],
    [
      'Components/Templates/SocialPageLayout/SocialPageLayout.style.scss',
      /\.(?:account-card|social-panel|request-state|profile-message-form)\b/
    ],
    [
      'Pages/CommunityForumPage/CommunityForumPage.style.scss',
      /\.request-state\b/
    ],
    ['Pages/MyProfilesPage/MyProfilesPage.style.scss', /\.button\b/],
    [
      'Components/Organisms/ToastViewport/ToastViewport.style.scss',
      /(?:^|[\s,])\.toast(?:\s*\{|,)/
    ],
    [
      'Components/Molecules/ProfileMessageItem/ProfileMessageItem.style.scss',
      /\.account-card__link\b|\.profile-message__action\b/
    ]
  ]

  const violations = forbiddenSelectors.flatMap(([relativePath, pattern]) => {
    const styles = readFileSync(path.join(sourceRoot, relativePath), 'utf8')
    return pattern.test(styles) ? [relativePath] : []
  })

  assert.deepEqual(violations, [])
})

test('global reset preserves inherited font sizes and native focus outlines', () => {
  const reset = readFileSync(path.join(sourceRoot, 'Assets/reset.css'), 'utf8')

  assert.doesNotMatch(reset, /font-size:\s*0\s*;/)
  assert.doesNotMatch(reset, /outline:\s*none\s*;/)
})



test('Button maps every declared size to its corresponding style modifier', () => {
  const component = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.component.tsx'),
    'utf8'
  )
  const types = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.types.ts'),
    'utf8'
  )
  const styles = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.style.scss'),
    'utf8'
  )

  assert.match(types, /ButtonSize = 'default' \| 'compact' \| 'dense'/)
  assert.match(component, /size === 'compact' \? 'button--compact'/)
  assert.match(component, /size === 'dense' \? 'button--dense'/)
  assert.match(styles, /&--compact\s*\{/)
  assert.match(styles, /&--dense\s*\{/)
})


test('application components are referenced outside their own files and barrels', () => {
  const componentFiles = codeFiles.filter((file) =>
    /[\\/]Components[\\/].+\\.component\\.tsx$/.test(file)
  )
  const orphanedComponents = componentFiles
    .filter((file) => {
      const componentName = path.basename(path.dirname(file))
      return !codeFiles.some((candidate) => {
        if (
          candidate === file ||
          ['index.ts', 'index.tsx'].includes(path.basename(candidate))
        ) {
          return false
        }

        return readFileSync(candidate, 'utf8').includes(componentName)
      })
    })
    .map((file) => path.relative(sourceRoot, file))

  assert.deepEqual(orphanedComponents, [])
})

test('every component and page style sheet is imported by its owner', () => {
  const unimportedStyles = styleFiles
    .filter((file) => file.endsWith('.style.scss'))
    .filter((file) => {
      const componentDirectory = path.dirname(file)
      const componentName = path.basename(componentDirectory)
      const styleName = path.basename(file).replace('.style.scss', '')
      const ownerCandidates = [
        path.join(componentDirectory, styleName + '.component.tsx'),
        path.join(componentDirectory, 'index.tsx'),
        path.join(componentDirectory, styleName + '.tsx'),
        path.join(componentDirectory, componentName + '.component.tsx')
      ]
      const ownerPath = ownerCandidates.find((candidate) =>
        existsSync(candidate)
      )

      if (!ownerPath) return true

      const owner = readFileSync(ownerPath, 'utf8')
      return !owner.includes(path.basename(file))
    })
    .map((file) => path.relative(sourceRoot, file))

  assert.deepEqual(unimportedStyles, [])
})

test('removed navigation selectors have no remaining stylesheet definitions', () => {
  const styles = styleFiles
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n')

  assert.doesNotMatch(styles, /&__collapsed-search\s*\{/)
  assert.doesNotMatch(styles, /&__account-label\s*\{/)
  assert.doesNotMatch(styles, /floating-navigation__menu-item--danger/)
})

test('frontend styles do not use !important', () => {
  const violations = styleFiles.flatMap((file) => {
    const content = readFileSync(file, 'utf8')
    return content
      .split(/\r?\n/)
      .map((line, index) => ({ file, line: index + 1, content: line.trim() }))
      .filter((entry) => /!important\b/i.test(entry.content))
  })

  assert.deepEqual(violations, [])
})

test('transparent icon buttons and modern select options share accessible visual states', () => {
  const buttonTypes = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.types.ts'),
    'utf8'
  )
  const buttonStyles = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.style.scss'),
    'utf8'
  )
  const selectStyles = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Select/Select.style.scss'),
    'utf8'
  )

  assert.match(buttonTypes, /'icon-transparent'/)
  assert.match(
    buttonStyles,
    /&--icon-transparent\s*\{[\s\S]*?background-color: transparent;/
  )
  assert.match(
    buttonStyles,
    /&--icon-transparent[\s\S]*?background-color: var\(--color-primary\);[\s\S]*?color: #fff;/
  )
  assert.ok(
    selectStyles.includes(
      '@supports (appearance: base-select) and selector(.select::picker(select))'
    )
  )
  assert.ok(selectStyles.includes('&::picker(select)'))
  assert.ok(selectStyles.includes('.select option:hover'))
  assert.ok(selectStyles.includes('.select option:focus-visible'))
  assert.ok(selectStyles.includes('.select option:checked'))
  assert.ok(selectStyles.includes('.select option::checkmark'))
})

test('light and dark appearances define equivalent shadow and focus effect tokens', () => {
  const sharedTokens = readFileSync(
    path.join(sourceRoot, 'Assets/Themes/nexus.theme.css'),
    'utf8'
  )
  const appearances = ['light.theme.css', 'dark.theme.css'].map((file) =>
    readFileSync(path.join(sourceRoot, 'Assets/Themes', file), 'utf8')
  )
  const tokens = [
    '--nexus-card-shadow',
    '--nexus-menu-shadow',
    '--nexus-navigation-shadow',
    '--nexus-control-shadow-hover',
    '--nexus-control-shadow-pressed',
    '--nexus-accent-glow'
  ]

  for (const token of tokens) {
    assert.match(sharedTokens, new RegExp(token + ':'))
    for (const appearance of appearances) {
      assert.match(appearance, new RegExp(token + ':'))
    }
  }
})

test('brand and status palette tokens have one source of truth', () => {
  const paletteFiles = [
    'Assets/Themes/main.theme.css',
    'Assets/Themes/light.theme.css',
    'Assets/Themes/dark.theme.css',
    'Assets/Themes/nexus.theme.css'
  ]
  const palette = paletteFiles.map((file) => ({
    file,
    content: readFileSync(path.join(sourceRoot, file), 'utf8')
  }))
  const sourceOfTruth = palette[0]
  const tokens = [
    '--color-primary',
    '--color-primary-weak',
    '--color-primary-strong',
    '--color-secondary',
    '--color-secondary-weak',
    '--color-secondary-strong',
    '--color-brand-accent',
    '--color-success',
    '--color-success-weak',
    '--color-success-strong',
    '--color-warning',
    '--color-warning-weak',
    '--color-warning-strong',
    '--color-error',
    '--color-error-weak',
    '--color-error-strong',
    '--color-cancel',
    '--color-cancel-weak',
    '--color-cancel-strong',
    '--color-enemies',
    '--color-allies'
  ]

  for (const token of tokens) {
    const declaresToken = (content) =>
      content
        .split(/\r?\n/)
        .some((line) => line.trimStart().startsWith(token + ':'))

    assert.ok(
      declaresToken(sourceOfTruth.content),
      token + ' must be declared in main.theme.css'
    )

    for (const appearance of palette.slice(1)) {
      assert.equal(
        declaresToken(appearance.content),
        false,
        token + ' must not be redeclared in ' + appearance.file
      )
    }
  }
})

test('loading indicator provides an accessible reduced-motion-aware spin', () => {
  const indicator = readFileSync(
    path.join(
      sourceRoot,
      'DesignSystem/Atoms/LoadingIndicator/LoadingIndicator.style.scss'
    ),
    'utf8'
  )

  assert.match(indicator, /@keyframes\s+loading-indicator-spin/)
  assert.match(
    indicator,
    /animation:\s*loading-indicator-spin\s+800ms\s+linear\s+infinite/
  )
  assert.match(indicator, /@media\s*\(prefers-reduced-motion:\s*reduce\)/)
})

test('reduced-motion reset outranks component-level animation declarations', () => {
  const globalStyles = readFileSync(
    path.join(sourceRoot, 'Assets/main.css'),
    'utf8'
  )
  assert.match(
    globalStyles,
    /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*html:root\s+\*/
  )
  assert.match(globalStyles, /html:root\s+\*::before/)
  assert.match(globalStyles, /html:root\s+\*::after/)
})

test('source directories use PascalCase consistently', () => {
  const invalidDirectories = walkDirectories(sourceRoot).filter((directory) => {
    const name = path.basename(directory)
    return !/^[A-Z][A-Za-z0-9]*$/.test(name)
  })

  assert.deepEqual(invalidDirectories, [])
  assert.ok(existsSync(path.join(sourceRoot, 'Pages')))
  assert.ok(existsSync(path.join(sourceRoot, 'Routes')))
})

test('page and route imports use the standardized directory names', () => {
  const staleImports = codeFiles.flatMap((file) => {
    const content = readFileSync(file, 'utf8')
    return /@\/pages\/|@\/routes(?:['"])/.test(content) ? [file] : []
  })

  assert.deepEqual(staleImports, [])
})

test('Nexus theme tokens and shared form-control styles have a single owner', () => {
  const theme = readFileSync(
    path.join(sourceRoot, 'Assets/Themes/nexus.theme.css'),
    'utf8'
  )
  const button = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.style.scss'),
    'utf8'
  )
  const formControl = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/_form-control.scss'),
    'utf8'
  )
  const input = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Input/Input.style.scss'),
    'utf8'
  )
  const select = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Select/Select.style.scss'),
    'utf8'
  )

  assert.ok(theme.includes('--nexus-button-font-size: 15px'))
  assert.ok(theme.includes('--nexus-button-font-weight: 500'))
  assert.ok(
    theme.includes('--nexus-control-focus-border: var(--color-primary-weak)')
  )
  assert.ok(
    theme.includes(
      '--nexus-control-focus-shadow: 0 0 0 2px var(--nexus-accent-glow)'
    )
  )
  assert.doesNotMatch(theme, /:where\([^)]*(?:button|input|textarea|select)/)
  assert.doesNotMatch(theme, /--nexus-input-focus-/)

  assert.ok(button.includes('font-size: var(--nexus-button-font-size, 14px)'))
  assert.ok(
    button.includes('font-weight: var(--nexus-button-font-weight, 400)')
  )
  assert.ok(button.includes('box-shadow: var(--nexus-control-shadow-hover)'))
  assert.ok(button.includes('box-shadow: var(--nexus-control-shadow-pressed)'))
  assert.ok(
    button.includes('--nexus-button-primary-active-background')
  )
  assert.ok(button.includes('var(--color-secondary-strong)'))

  assert.ok(formControl.includes('@mixin focus'))
  assert.ok(formControl.includes('@mixin disabled'))
  assert.ok(
    formControl.includes(
      'var(--nexus-control-focus-border, var(--color-primary-strong))'
    )
  )
  assert.ok(formControl.includes('var(--nexus-control-focus-shadow, none)'))

  for (const [name, styles] of [
    ['Input', input],
    ['Select', select]
  ]) {
    assert.ok(styles.includes('@include formControl.base'), name)
    assert.ok(styles.includes('@include formControl.focus'), name)
    assert.ok(styles.includes('@include formControl.disabled'), name)
    const controlStyles = name === 'Select' ? styles.split('@supports')[0] : styles
    assert.doesNotMatch(controlStyles, /:disabled|:focus-visible/, name)
  }

  for (const selector of [
    '.button {',
    '.button--primary {',
    '.button--secondary {',
    '.button--cancel {',
    '.input {'
  ]) {
    assert.equal(
      theme.includes(selector),
      false,
      `${selector} must be owned by its component`
    )
  }
})

test('sign-in and sign-up share one auth form implementation', () => {
  const signIn = readFileSync(
    path.join(sourceRoot, 'Pages/SignInPage/SignInPage.component.tsx'),
    'utf8'
  )
  const signUp = readFileSync(
    path.join(sourceRoot, 'Pages/SignUpPage/SignUpPage.component.tsx'),
    'utf8'
  )
  const authFormPanel = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/AuthFormPanel/AuthFormPanel.component.tsx'
    ),
    'utf8'
  )
  const authPageStyles = readFileSync(
    path.join(
      sourceRoot,
      'Components/Templates/AuthPageLayout/AuthPageLayout.style.scss'
    ),
    'utf8'
  )

  for (const page of [signIn, signUp]) {
    assert.match(page, /<AuthFormPanel\b/)
    assert.doesNotMatch(
      page,
      /<form\b|<Button\b|<FormErrorMessage\b|auth-form-content/
    )
  }

  assert.match(authFormPanel, /<form className="auth-form-panel__form"/)
  assert.match(authFormPanel, /<FormErrorMessage/)
  assert.match(authFormPanel, /<Button/)
  assert.doesNotMatch(authPageStyles, /auth-form-content|\.auth-form\b/)
})

test('auth story features are configured as data and rendered from one template', () => {
  const authPage = readFileSync(
    path.join(
      sourceRoot,
      'Components/Templates/AuthPageLayout/AuthPageLayout.component.tsx'
    ),
    'utf8'
  )

  assert.equal(
    (authPage.match(/className="auth-split-page__feature"/g) ?? []).length,
    1
  )
  assert.match(
    authPage,
    /AUTH_STORY_FEATURES\.map\(\(\{ number, title, description \}\) =>/
  )

  for (const key of [
    'AUTH_STORY_PROFILES_TITLE',
    'AUTH_STORY_PROFILES_DESCRIPTION',
    'AUTH_STORY_COMMUNITIES_TITLE',
    'AUTH_STORY_COMMUNITIES_DESCRIPTION',
    'AUTH_STORY_CONNECTIONS_TITLE',
    'AUTH_STORY_CONNECTIONS_DESCRIPTION'
  ]) {
    assert.ok(
      authPage.includes(key),
      key + ' must remain in the feature configuration'
    )
  }
})

test('profile and community create/edit pages share one entity form structure', () => {
  const pagePaths = [
    'Pages/CreateProfilePage/CreateProfilePage.component.tsx',
    'Pages/EditProfilePage/EditProfilePage.component.tsx',
    'Pages/CreateCommunityPage/CreateCommunityPage.component.tsx',
    'Pages/EditCommunityPage/EditCommunityPage.component.tsx'
  ]
  const entityEditorForm = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/EntityEditorForm/EntityEditorForm.component.tsx'
    ),
    'utf8'
  )

  for (const relativePath of pagePaths) {
    const page = readFileSync(path.join(sourceRoot, relativePath), 'utf8')
    assert.match(page, /<EntityEditorForm\b/, relativePath)
    assert.doesNotMatch(
      page,
      /<form\b|<EntityDetailsFields\b|<FormErrorMessage\b|entity-form-page__actions/,
      relativePath
    )
  }

  assert.match(entityEditorForm, /<form className="entity-form-page__form"/)
  assert.match(entityEditorForm, /<EntityDetailsFields/)
  assert.match(entityEditorForm, /<FormErrorMessage/)
  assert.match(entityEditorForm, /entity-form-page__actions/)
  assert.match(entityEditorForm, /props.about.length > 8000/)
})

test('community and profile directories share one listing structure', () => {
  const pagePaths = [
    'Pages/CommunitiesPage/CommunitiesPage.component.tsx',
    'Pages/ProfileCommunitiesPage/ProfileCommunitiesPage.component.tsx',
    'Pages/ProfileFriendsPage/ProfileFriendsPage.component.tsx'
  ]
  const listing = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/EntityDirectoryListing/EntityDirectoryListing.component.tsx'
    ),
    'utf8'
  )

  for (const relativePath of pagePaths) {
    const page = readFileSync(path.join(sourceRoot, relativePath), 'utf8')
    assert.match(page, /<EntityDirectoryListing\b/, relativePath)
    assert.doesNotMatch(
      page,
      /<RequestState\b|<EntityDirectoryGrid\b|<Pagination\b|<PaginatedListControls\b/,
      relativePath
    )
  }

  assert.match(listing, /<PaginatedListControls/)
  assert.match(listing, /<RequestState/)
  assert.match(listing, /<EntityDirectoryGrid/)
  assert.match(listing, /<Pagination/)
})

test('rich-text post composers share one form and action structure', () => {
  const componentPaths = [
    'Components/Organisms/CommunityForumTopicComposer/CommunityForumTopicComposer.component.tsx',
    'Components/Organisms/CommunityForumReplyComposer/CommunityForumReplyComposer.component.tsx',
    'Components/Organisms/HomePagePostComposer/HomePagePostComposer.component.tsx',
    'Components/Organisms/ProfileMessageComposer/ProfileMessageComposer.component.tsx'
  ]
  const sharedForm = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/RichTextComposerForm/RichTextComposerForm.component.tsx'
    ),
    'utf8'
  )

  for (const relativePath of componentPaths) {
    const component = readFileSync(path.join(sourceRoot, relativePath), 'utf8')
    assert.match(component, /<RichTextComposerForm\b/, relativePath)
    assert.doesNotMatch(
      component,
      /<form\b|<RichTextComposerField\b|<ComposerActions\b/,
      relativePath
    )
  }

  assert.match(sharedForm, /<form className=\{className\}/)
  assert.match(sharedForm, /<RichTextComposerField/)
  assert.match(sharedForm, /<ComposerActions/)
  assert.match(sharedForm, /<Button\b[\s\S]*?type="submit"/)
})

test('sign-in and sign-up share the email and password field structure', () => {
  const pagePaths = ['Pages/SignInPage/SignInPage.component.tsx', 'Pages/SignUpPage/SignUpPage.component.tsx']
  const credentialsFields = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/AuthCredentialsFields/AuthCredentialsFields.component.tsx'
    ),
    'utf8'
  )

  for (const relativePath of pagePaths) {
    const page = readFileSync(path.join(sourceRoot, relativePath), 'utf8')
    assert.match(page, /<AuthCredentialsFields\b/, relativePath)
    assert.doesNotMatch(page, /<FormField\b/, relativePath)
  }

  assert.equal((credentialsFields.match(/<FormField/g) ?? []).length, 1)
  assert.match(credentialsFields, /fields\.map\(/)
  assert.match(credentialsFields, /passwordConfirmation\s*\?/)
  assert.match(credentialsFields, /AUTH_EMAIL_LABEL/)
  assert.match(credentialsFields, /AUTH_PASSWORD_LABEL/)
  assert.match(credentialsFields, /AUTH_CONFIRM_PASSWORD_LABEL/)
})

test('modal close control uses the shared icon button variant', () => {
  const modal = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Organisms/Modal/Modal.style.scss'),
    'utf8'
  )
  const button = readFileSync(
    path.join(sourceRoot, 'DesignSystem/Atoms/Button/Button.style.scss'),
    'utf8'
  )

  assert.equal(modal.split('&__close {').length - 1, 2)
  assert.doesNotMatch(modal, /&__close\.button/)
  assert.ok(modal.includes('position: absolute'))
  assert.ok(button.includes('&--icon'))
  assert.ok(button.includes('width: var(--nexus-icon-button-size, 40px)'))
  assert.ok(button.includes('height: var(--nexus-icon-button-size, 40px)'))
})

test('shared form error atom replaces legacy auth-specific error classes', () => {
  const obsoleteClasses = ['auth-card__error', 'form-field__error']
  const references = codeFiles.flatMap((file) => {
    const content = readFileSync(file, 'utf8')
    return obsoleteClasses
      .filter((className) => content.includes(className))
      .map((className) => ({ file, className }))
  })

  assert.deepEqual(references, [])
})

test('Nexus theme contains no unconsumed tokens or obsolete auth-card selectors', () => {
  const themePath = path.join(sourceRoot, 'Assets/Themes/nexus.theme.css')
  const unusedTokens = ['--nexus-control-shadow', '--nexus-accent-highlight']
  const tokenReferences = sourceFiles.flatMap((file) => {
    if (file === themePath) return []
    const content = readFileSync(file, 'utf8')
    return unusedTokens
      .filter((token) =>
        [
          `var(${token})`,
          `var(${token},`,
          `getPropertyValue('${token}')`,
          `getPropertyValue("${token}")`,
          `setProperty('${token}'`,
          `setProperty("${token}"`
        ].some((reference) => content.includes(reference))
      )
      .map((token) => ({ file, token }))
  })
  const authCardReferences = codeFiles.filter((file) =>
    readFileSync(file, 'utf8').includes('auth-card')
  )

  assert.deepEqual(tokenReferences, [])
  assert.deepEqual(authCardReferences, [])
})

test('entity directory styles are nested under the owning AccountCard block', () => {
  const styles = readFileSync(
    path.join(
      sourceRoot,
      'Components/Atoms/AccountCard/AccountCard.style.scss'
    ),
    'utf8'
  )

  assert.ok(styles.startsWith('.account-card {'))
  assert.ok(styles.includes('&__profile-entry {'))
  assert.ok(styles.includes('&--card {'))
  assert.equal(styles.includes('.account-card__profile-entry {'), false)
})

test('community page and member directory styles use component-scoped BEM nesting', () => {
  const forumPreviewStyles = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/CommunityPageForumPreview/CommunityPageForumPreview.style.scss'
    ),
    'utf8'
  )
  const memberDirectoryStyles = readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/CommunityMemberDirectory/CommunityMemberDirectory.style.scss'
    ),
    'utf8'
  )

  assert.ok(forumPreviewStyles.startsWith('.community-page {'))
  assert.ok(forumPreviewStyles.includes('&__forum {'))
  assert.equal(forumPreviewStyles.includes('.community-page__forum {'), false)

  assert.ok(memberDirectoryStyles.startsWith('.community-member-directory {'))
  assert.ok(memberDirectoryStyles.includes('&__tabs {'))
  assert.equal(
    memberDirectoryStyles.includes('.community-member-directory__tabs {'),
    false
  )
})

test('Nexus card and appearance shadow tokens are consumed by card components', () => {
  const theme = readFileSync(
    path.join(sourceRoot, 'Assets/Themes/nexus.theme.css'),
    'utf8'
  )
  const lightTheme = readFileSync(
    path.join(sourceRoot, 'Assets/Themes/light.theme.css'),
    'utf8'
  )
  const darkTheme = readFileSync(
    path.join(sourceRoot, 'Assets/Themes/dark.theme.css'),
    'utf8'
  )
  const cardStyles = [
    'Components/Atoms/AccountCard/AccountCard.style.scss',
    'Components/Atoms/SocialPanel/SocialPanel.style.scss',
    'Components/Organisms/SocialSidebar/SocialSidebar.style.scss',
    'Components/Templates/EntityFormPageLayout/EntityFormPageLayout.style.scss',
    'Components/Organisms/ProfileMessageComposer/ProfileMessageComposer.style.scss',
    'Components/Molecules/ProfileMessageItem/ProfileMessageItem.style.scss'
  ]
  const appearanceTokens = [
    '--nexus-card-shadow',
    '--nexus-menu-shadow',
    '--nexus-navigation-shadow',
    '--nexus-control-shadow-hover',
    '--nexus-control-shadow-pressed',
    '--nexus-accent-glow'
  ]

  assert.ok(theme.includes('--nexus-card-background:'))

  for (const token of appearanceTokens) {
    assert.ok(theme.includes(token + ':'))
    assert.ok(lightTheme.includes(token + ':'))
    assert.ok(darkTheme.includes(token + ':'))
  }

  for (const file of cardStyles) {
    const styles = readFileSync(path.join(sourceRoot, file), 'utf8')
    assert.ok(
      styles.includes(
        'background: var(--nexus-card-background, var(--color-surface))'
      ),
      file
    )
    assert.ok(styles.includes('box-shadow: var(--nexus-card-shadow)'), file)
  }

  for (const selector of [
    '.account-card,',
    '.social-sidebar-card,',
    '.social-panel,',
    '.social-preview-panel,',
    '.entity-form-page__card,',
    '.profile-message-form,',
    '.profile-message,'
  ]) {
    assert.equal(
      theme.includes(selector),
      false,
      `${selector} must be styled by its component`
    )
  }

  const obsoleteForumSelectors = [
    'community-forum__topic',
    'community-forum__composer'
  ]
  const references = codeFiles.flatMap((file) => {
    const source = readFileSync(file, 'utf8')
    const classTokens = source.match(/[A-Za-z0-9_-]+/g) ?? []
    return obsoleteForumSelectors
      .filter((className) => classTokens.includes(className))
      .map((className) => ({ file, className }))
  })
  assert.deepEqual(references, [])
})

test('image sizing has one low-specificity global definition', () => {
  const reset = readFileSync(path.join(sourceRoot, 'Assets/reset.css'), 'utf8')
  const mainStyles = readFileSync(
    path.join(sourceRoot, 'Assets/main.css'),
    'utf8'
  )

  assert.equal(reset.includes('img {'), false)
  assert.ok(mainStyles.includes(':where(img, video, canvas) {'))
  assert.ok(mainStyles.includes('max-width: 100%'))
})

test('component directories contain one implementation and no nested components', () => {
  const componentLayerRoots = [
    'Components/Atoms',
    'Components/Molecules',
    'Components/Organisms',
    'Components/Templates',
    'DesignSystem/Atoms',
    'DesignSystem/Molecules',
    'DesignSystem/Organisms'
  ]

  const violations = []

  for (const relativeRoot of componentLayerRoots) {
    const layerRoot = path.join(sourceRoot, relativeRoot)
    const componentDirectories = readdirSync(layerRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join(layerRoot, entry.name))

    for (const directory of componentDirectories) {
      const implementations = walk(directory).filter((file) =>
        file.endsWith('.component.tsx')
      )
      const expectedImplementation = path.join(
        directory,
        path.basename(directory) + '.component.tsx'
      )

      if (
        implementations.length !== 1 ||
        implementations[0] !== expectedImplementation
      ) {
        violations.push({
          directory: path.relative(sourceRoot, directory),
          implementations: implementations.map((file) =>
            path.relative(sourceRoot, file)
          )
        })
      }
    }
  }

  assert.deepEqual(violations, [])
})

test('component imports respect Atomic Design layer boundaries', () => {
  const layerOrder = ['Atoms', 'Molecules', 'Organisms', 'Templates']
  const violations = []

  for (const file of codeFiles) {
    const segments = file.split(path.sep)
    const componentsIndex = segments.lastIndexOf('Components')
    const designSystemIndex = segments.lastIndexOf('DesignSystem')
    const isDesignSystemFile = designSystemIndex >= 0
    const sourceLayer =
      componentsIndex >= 0 ? segments[componentsIndex + 1] : null
    const sourceComponent =
      componentsIndex >= 0 && segments.length > componentsIndex + 3
        ? segments[componentsIndex + 2]
        : null

    if (
      !isDesignSystemFile &&
      (!layerOrder.includes(sourceLayer) || !sourceComponent)
    )
      continue

    const content = readFileSync(file, 'utf8')
    const imports = [
      ...content.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"]([^'"]+)['"]/g)
    ].map((match) => match[1])

    for (const importPath of imports) {
      const resolvedImport =
        importPath === '@/Components'
          ? path.join(sourceRoot, 'Components')
          : importPath.startsWith('@/Components/')
            ? path.resolve(sourceRoot, importPath.slice(2))
            : importPath.startsWith('.')
              ? path.resolve(path.dirname(file), importPath)
              : null

      if (!resolvedImport) continue

      const relativeImport = path.relative(sourceRoot, resolvedImport)
      if (
        relativeImport === '..' ||
        relativeImport.startsWith('..' + path.sep) ||
        path.isAbsolute(relativeImport)
      )
        continue

      const targetSegments = relativeImport.split(path.sep)
      if (targetSegments[0] !== 'Components') continue

      const targetLayer = targetSegments[1]
      const targetComponent = targetSegments[2]

      if (isDesignSystemFile) {
        violations.push({
          file: path.relative(sourceRoot, file),
          importPath,
          reason: 'DesignSystem cannot depend on application Components'
        })
        continue
      }

      if (!layerOrder.includes(targetLayer) || !targetComponent) {
        violations.push({
          file: path.relative(sourceRoot, file),
          importPath,
          reason:
            'Component imports must target an explicit component, not an aggregate barrel'
        })
        continue
      }

      if (sourceLayer === targetLayer && sourceComponent === targetComponent) {
        continue
      }

      const sourceIndex = layerOrder.indexOf(sourceLayer)
      const targetIndex = layerOrder.indexOf(targetLayer)
      const invalidDependency =
        sourceLayer === 'Atoms' ? true : targetIndex > sourceIndex

      if (invalidDependency) {
        violations.push({
          file: path.relative(sourceRoot, file),
          importPath,
          reason: sourceLayer + ' cannot depend on ' + targetLayer
        })
      }
    }
  }

  assert.deepEqual(violations, [])
})
