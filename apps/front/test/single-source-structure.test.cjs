const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const typescript = require('typescript')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

function count(source, expression) {
  return [...source.matchAll(expression)].length
}

test('floating navigation renders all destinations through one Link template', () => {
  const source = readSource(
    'Components/Organisms/FloatingNavigationLinks/FloatingNavigationLinks.component.tsx'
  )

  assert.match(source, /const links = \[/)
  assert.match(source, /links\.map\(/)
  assert.equal(count(source, /<Link\b/g), 1)
  for (const key of [
    'home',
    'profile',
    'friends',
    'messages',
    'communities'
  ]) {
    assert.ok(
      source.includes(`key: '${key}'`),
      `missing navigation destination: ${key}`
    )
  }
  assert.ok(
    source.indexOf("key: 'messages'") < source.indexOf("key: 'friends'"),
    'messages must remain before friends in the navigation'
  )
})

test('my profiles is accessed from the account menu, not the global sidebar', () => {
  const sidebar = readSource(
    'Components/Organisms/FloatingNavigationLinks/FloatingNavigationLinks.component.tsx'
  )
  const account = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )

  assert.doesNotMatch(sidebar, /my-profiles|ROUTES\.myProfiles/)
  assert.match(account, /key: 'my-profiles'[\s\S]*?to: ROUTES\.myProfiles/)
})

test('account menu renders three action categories without a profile switcher', () => {
  const source = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )
  const styles = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.style.scss'
  )
  const types = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.types.ts'
  )

  assert.ok(source.includes('account-menu__category--profile'))
  assert.ok(source.includes('account-menu__category--account'))
  assert.ok(source.includes('account-menu__category--danger'))
  assert.equal(count(source, /<ButtonLink/g), 2)
  assert.equal(count(source, /<Button/g) - count(source, /<ButtonLink/g), 2)
  for (const key of [
    'create-community',
    'profile-settings',
    'my-profiles',
    'create-profile',
    'display-settings',
    'delete-account',
    'sign-out'
  ]) {
    assert.ok(source.includes("key: '" + key + "'"), key)
  }
  assert.ok(source.includes('<item.Icon'))
  assert.ok(source.includes('<span>{item.label}</span>'))
  assert.ok(styles.includes('.account-menu__category + .account-menu__category'))
  assert.doesNotMatch(types, /ProfileSwitcher|profilesLoading|onSelectProfile/)
})
test('home sidebar renders previews from one configuration list', () => {
  const source = readSource(
    'Components/Organisms/HomePageRightSidebar/HomePageRightSidebar.component.tsx'
  )

  assert.match(source, /const previews: PreviewConfiguration\[\] = \[/)
  assert.match(source, /previews\.map\(/)
  assert.equal(count(source, /<EntityAvatarPreview\b/g), 1)
})

test('empty friend and community search actions are shown only to the profile owner', () => {
  const friends = readSource(
    'Pages/ProfileFriendsPage/ProfileFriendsPage.component.tsx'
  )
  const communities = readSource(
    'Pages/ProfileCommunitiesPage/ProfileCommunitiesPage.component.tsx'
  )

  assert.match(friends, /isOwner \?[\s\S]*?RELATIONSHIP_FRIENDS_EMPTY_SEARCH/)
  assert.match(communities, /isOwner \?[\s\S]*?PROFILE_COMMUNITIES_DISCOVER/)
})

test('owned profiles render as vertical rows with four columns and the current profile first', () => {
  const page = readSource(
    'Pages/MyProfilesPage/MyProfilesPage.component.tsx'
  )
  const entry = readSource(
    'Components/Molecules/ProfileListEntry/ProfileListEntry.component.tsx'
  )
  const styles = readSource(
    'Components/Molecules/ProfileListEntry/ProfileListEntry.style.scss'
  )

  assert.match(page, /profile=\{currentProfile\}[\s\S]*?isCurrent/)
  assert.ok(
    page.indexOf('profile={currentProfile}') < page.indexOf('otherProfiles.map')
  )
  assert.match(page, /otherProfiles\.map\(/)
  assert.match(entry, /profile\.friendsCount/)
  assert.match(entry, /profile\.communitiesCount/)
  assert.match(entry, /profile\.notificationsCount/)
  assert.equal(count(entry, /<ButtonLink\b/g), 2)
  assert.equal(count(entry, /<Button\b/g), 2)
  assert.match(entry, /variation="icon-transparent"/)
  assert.match(styles, /grid-template-columns: 76px minmax\(150px, 1fr\) minmax\(240px, 1\.2fr\) auto/)
  assert.match(styles, /object-fit: contain/)
})

test('profile edit and account creation actions live in the account menu', () => {
  const page = readSource('Pages/ProfilePage/ProfilePage.component.tsx')
  const account = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )
  const profileList = readSource(
    'Components/Molecules/ProfileListEntry/ProfileListEntry.component.tsx'
  )

  assert.doesNotMatch(page, /PROFILE_EDIT|openEditProfile/)
  assert.match(account, /className="account-menu__edit-profile"/)
  assert.match(account, /to=\{ROUTES\.profile \+ '\/' \+ currentProfile\.url \+ '\/edit'\}/)
  assert.match(account, /key: 'create-community'/)
  assert.match(account, /key: 'create-profile'/)
  assert.match(profileList, /PROFILE_DUPLICATE/)
  assert.match(profileList, /PROFILE_EDIT/)
  assert.match(profileList, /PROFILE_DELETE/)
})

test('profile and community home links return to their own entity root and reuse sidebar icons', () => {
  const profile = readSource(
    'Components/Organisms/ProfileSidebar/ProfileSidebar.component.tsx'
  )
  const community = readSource(
    'Components/Organisms/CommunitySidebar/CommunitySidebar.component.tsx'
  )

  assert.match(profile, /href: ROUTES\.profile \+ '\/' \+ profile\.url,[\s\S]*?label: t\('HOME_TITLE'\)[\s\S]*?Icon: FiHome/)
  assert.match(community, /href: ROUTES\.community \+ '\/' \+ community\.url,[\s\S]*?label: t\('HOME_TITLE'\)[\s\S]*?Icon: FiHome/)
})
test('profile sidebar renders friend and community previews from one configuration list', () => {
  const source = readSource('Pages/ProfilePage/ProfilePage.component.tsx')

  assert.match(source, /const previews:/)
  assert.match(source, /previews\.map\(/)
  assert.equal(count(source, /<EntityAvatarPreview\b/g), 1)
})

test('social sidebar profile pictures preserve their natural aspect ratio', () => {
  const styles = readSource(
    'Components/Organisms/SocialSidebar/SocialSidebar.style.scss'
  )

  assert.doesNotMatch(styles, /aspect-ratio:\s*1\s*;/)
  assert.match(
    styles,
    /&__picture[\s\S]*?img[\s\S]*?height:\s*auto;[\s\S]*?object-fit:\s*contain;/
  )
  assert.doesNotMatch(styles, /height:\s*104px/)
})

test('community member sections share their card, request, list and pagination structure', () => {
  const directory = readSource(
    'Components/Organisms/CommunityMemberDirectory/CommunityMemberDirectory.component.tsx'
  )
  const pending = readSource(
    'Components/Organisms/CommunityPendingMembersSection/CommunityPendingMembersSection.component.tsx'
  )
  const shared = readSource(
    'Components/Organisms/CommunityMemberSection/CommunityMemberSection.component.tsx'
  )

  assert.equal(count(directory, /<CommunityMemberSection\b/g), 1)
  assert.equal(count(pending, /<CommunityMemberSection\b/g), 1)
  assert.match(shared, /<RequestState\b/)
  assert.match(shared, /<CommunityMemberList\b/)
  assert.match(shared, /<Pagination\b/)
})

test('preference options use data-driven rendering', () => {
  const files = [
    'Components/Organisms/CommunityPrivacySelector/CommunityPrivacySelector.component.tsx',
    'Components/Organisms/ProfileSettingsMessageAudience/ProfileSettingsMessageAudience.component.tsx',
    'Pages/CreateProfilePage/CreateProfilePage.component.tsx'
  ]

  for (const file of files) {
    assert.match(readSource(file), /\.map\(\s*\(?option\)?\s*=>/)
  }

  assert.match(
    readSource('Pages/CreateProfilePage/CreateProfilePage.component.tsx'),
    /const profileTypes = \[[\s\S]*?\] as const/
  )
})

test('profile and community about panels use one shared panel structure', () => {
  const shared = readSource(
    'Components/Organisms/SocialAboutPanel/SocialAboutPanel.component.tsx'
  )
  const profile = readSource('Pages/ProfilePage/ProfilePage.component.tsx')
  const community = readSource(
    'Components/Organisms/CommunityPageAboutPreview/CommunityPageAboutPreview.component.tsx'
  )

  assert.match(shared, /<SocialPanel\b/)
  assert.match(shared, /<header\b/)
  assert.equal(count(profile, /<SocialAboutPanel\b/g), 1)
  assert.equal(count(community, /<SocialAboutPanel\b/g), 1)
})

test('forum access notices share one structure while allowing contextual actions', () => {
  const consumers = [
    'Pages/CommunityForumPage/CommunityForumPage.component.tsx',
    'Pages/CreateCommunityForumTopicPage/CreateCommunityForumTopicPage.component.tsx',
    'Components/Organisms/CommunityForumReplyComposer/CommunityForumReplyComposer.component.tsx'
  ]

  for (const file of consumers) {
    assert.match(readSource(file), /<CommunityForumAccessNotice\b/)
  }

  const shared = readSource(
    'Components/Molecules/CommunityForumAccessNotice/CommunityForumAccessNotice.component.tsx'
  )
  assert.match(shared, /signInHref/)
  assert.match(shared, /action\}/)
  assert.match(shared, /community-forum__join/)
})

test('account identity links compose the shared avatar link instead of duplicating it', () => {
  const shared = readSource(
    'Components/Molecules/IdentityAvatarLink/IdentityAvatarLink.component.tsx'
  )
  const account = readSource(
    'Components/Molecules/AccountIdentityLink/AccountIdentityLink.component.tsx'
  )

  assert.match(shared, /<Link\b/)
  assert.match(shared, /<IdentityAvatar\b/)
  assert.match(account, /<IdentityAvatarLink\b/)
  assert.equal(count(account, /<Link\b/g), 0)
  assert.equal(count(account, /<IdentityAvatar\b/g), 0)
})

test('forum topic list omits author avatars while forum entries retain them', () => {
  const entry = readSource(
    'Components/Molecules/CommunityForumEntry/CommunityForumEntry.component.tsx'
  )
  const topic = readSource(
    'Components/Molecules/CommunityForumTopicItem/CommunityForumTopicItem.component.tsx'
  )
  const shared = readSource(
    'Components/Molecules/CommunityForumAuthorAvatar/CommunityForumAuthorAvatar.component.tsx'
  )
  const topicStyles = readSource(
    'Components/Molecules/CommunityForumTopicItem/CommunityForumTopicItem.style.scss'
  )

  assert.equal(entry.split('<CommunityForumAuthorAvatar').length - 1, 1)
  assert.equal(topic.split('<CommunityForumAuthorAvatar').length - 1, 0)
  assert.ok(topic.includes('<CommunityForumAuthorName'))
  assert.ok(shared.includes('<IdentityAvatarLink'))
  assert.ok(shared.includes('<IdentityAvatar'))
  assert.ok(shared.includes("to={ROUTES.profile + '/' + author.url}"))
  assert.doesNotMatch(topicStyles, /__author|__avatar/)
})

test('floating navigation sidebar backdrop uses the Design System Button', () => {
  const component = readSource(
    'Components/Organisms/FloatingNavigationSidebar/FloatingNavigationSidebar.component.tsx'
  )
  const styles = readSource(
    'Components/Organisms/FloatingNavigationSidebar/FloatingNavigationSidebar.style.scss'
  )
  const buttonStyles = readSource('DesignSystem/Atoms/Button/Button.style.scss')

  assert.equal(component.includes('<button'), false)
  assert.ok(
    component.includes('className="floating-navigation-sidebar__backdrop"')
  )
  assert.ok(component.includes('variation="backdrop"'))
  assert.ok(styles.includes('&__backdrop'))
  assert.ok(buttonStyles.includes('&--backdrop'))
})

test('rich text toolbar consumers use the shared Design System button', () => {
  const consumers = [
    'Components/Atoms/ToolbarCommandButton/ToolbarCommandButton.component.tsx',
    'Components/Atoms/RichTextLinkButton/RichTextLinkButton.component.tsx',
    'Components/Molecules/InsertImageButton/InsertImageButton.component.tsx'
  ]

  for (const file of consumers) {
    const source = readSource(file)
    assert.match(source, /ToolbarButton/)
    assert.equal(count(source, /<Button\b/g), 0)
  }

  const shared = readSource(
    'DesignSystem/Molecules/ToolbarButton/ToolbarButton.component.tsx'
  )
  assert.equal(count(shared, /<Button\b/g), 1)
})


test('topbar search keeps the icon button variant', () => {
  const source = readSource(
    'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.component.tsx'
  )

  assert.match(source, /<Button variation="icon"/)
  assert.doesNotMatch(source, /<Button variation="transparent"/)
})

test('search results delegate loading, error and empty states to RequestState', () => {
  const source = readSource(
    'Components/Organisms/SearchResultsPanel/SearchResultsPanel.component.tsx'
  )

  assert.equal(count(source, /<RequestState\b/g), 1)
  assert.match(source, /loadingMessage=/)
  assert.match(source, /errorMessage=/)
  assert.match(source, /emptyMessage=/)
})

test('entity edit page composes its page layout once for all request states', () => {
  const source = readSource(
    'Components/Templates/EntityEditPageLayout/EntityEditPageLayout.component.tsx'
  )

  assert.equal(count(source, /<EntityFormPageLayout\b/g), 1)
  assert.match(source, /<RequestState\b/)
  assert.match(source, /!isTypeCompatible/)
})

test('FormField and SelectField share one structural field layout', () => {
  const formField = readSource(
    'DesignSystem/Molecules/FormField/FormField.component.tsx'
  )
  const selectField = readSource(
    'DesignSystem/Molecules/SelectField/SelectField.component.tsx'
  )
  const shared = readSource(
    'DesignSystem/Molecules/FieldLayout/FieldLayout.component.tsx'
  )

  assert.equal(count(formField, /<FieldLayout\b/g), 1)
  assert.equal(count(selectField, /<FieldLayout\b/g), 1)
  assert.match(shared, /<Label\b/)
})

test('home activity descriptions share one paragraph and link template', () => {
  const source = readSource(
    'Components/Molecules/HomePageActivityEntry/HomePageActivityEntry.component.tsx'
  )

  assert.match(source, /switch \(activity\.type\)/)
  assert.equal(
    count(source, /<p className="home-page__activity-description">/g),
    1
  )
  assert.equal(count(source, /<Link\b/g), 1)
  for (const type of [
    'friend_connected',
    'community_created',
    'community_membership'
  ]) {
    assert.ok(
      source.includes(`case '${type}':`),
      `missing activity description: ${type}`
    )
  }
})

test('authentication credentials render from one typed field template', () => {
  const source = readSource(
    'Components/Organisms/AuthCredentialsFields/AuthCredentialsFields.component.tsx'
  )

  assert.match(source, /const fields: CredentialField\[\] = \[/)
  assert.match(source, /fields\.map\(/)
  assert.equal(count(source, /<FormField\b/g), 1)
  assert.match(source, /passwordConfirmation\.onChange/)
})

test('entity and community member directories share one account entry', () => {
  const grid = readSource(
    'Components/Organisms/EntityDirectoryGrid/EntityDirectoryGrid.component.tsx'
  )
  const member = readSource(
    'Components/Molecules/CommunityMemberEntry/CommunityMemberEntry.component.tsx'
  )
  const shared = readSource(
    'Components/Molecules/AccountDirectoryEntry/AccountDirectoryEntry.component.tsx'
  )

  assert.equal(count(grid, /<AccountDirectoryEntry\b/g), 1)
  assert.equal(count(member, /<AccountDirectoryEntry\b/g), 1)
  assert.equal(count(shared, /<AccountIdentityLink\b/g), 1)
})

test('forum author names share the link and unknown-author fallback', () => {
  const consumers = [
    'Components/Molecules/CommunityForumEntry/CommunityForumEntry.component.tsx',
    'Components/Molecules/CommunityForumTopicItem/CommunityForumTopicItem.component.tsx'
  ]

  for (const file of consumers) {
    assert.equal(count(readSource(file), /<CommunityForumAuthorName\b/g), 1)
  }

  const shared = readSource(
    'Components/Molecules/CommunityForumAuthorName/CommunityForumAuthorName.component.tsx'
  )
  assert.equal(count(shared, /<Link\b/g), 1)
  assert.match(shared, /unknownAuthorLabel/)
})

test('profile message actions share one button template', () => {
  const source = readSource(
    'Components/Molecules/ProfileMessageItem/ProfileMessageItem.component.tsx'
  )

  assert.equal(count(source, /<Button\b/g), 1)
  assert.equal(count(source, /<ProfileMessageActionButton\b/g), 3)
  assert.match(source, /ariaPressed=\{Boolean\(message\.isFavorite\)\}/)
  assert.match(source, /variation="danger-ghost"/)
  assert.match(source, /size="dense"/)
})

test('authenticated and guest routes share one session initialization error state', () => {
  const routes = [
    'Routes/AuthenticatedRoute.component.tsx',
    'Routes/GuestRoute.component.tsx'
  ]

  for (const file of routes) {
    const source = readSource(file)
    assert.equal(count(source, /<RouteSessionErrorState\b/g), 1)
    assert.match(source, /RouteSessionErrorState\.component/)
  }

  const shared = readSource('Routes/RouteSessionErrorState.component.tsx')
  assert.equal(count(shared, /<RequestState\b/g), 1)
  assert.match(shared, /onRetry/)
})


test('account navigation is aligned beside notifications and contains display settings', () => {
  const source = readSource(
    'Components/Organisms/FloatingNavigationBar/FloatingNavigationBar.component.tsx'
  )
  const actionsStart = source.indexOf(
    '<div className="floating-navigation__actions">'
  )
  const headerEnd = source.indexOf('</header>', actionsStart)
  const actions = source.slice(actionsStart, headerEnd)

  assert.ok(actionsStart >= 0)
  assert.ok(headerEnd > actionsStart)
  assert.ok(actions.indexOf('<NotificationsMenu') < actions.indexOf('<AccountMenu'))
  assert.ok(actions.includes("isOpen={activePanel === 'account'}"))
  assert.equal(source.includes('floating-navigation__account-trigger'), false)
  assert.equal(source.includes('FiSettings'), false)
  assert.match(source, /onOpenSettings=\{handleOpenSettings\}/)
  assert.match(source, /if \(!isAuthenticated \|\| !hasProfiles\) return null/)
})

test('account and notification menus share one trigger and container structure', () => {
  const shared = readSource(
    'Components/Molecules/FloatingNavigationMenu/FloatingNavigationMenu.component.tsx'
  )
  const account = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )
  const notifications = readSource(
    'Components/Organisms/NotificationsMenu/NotificationsMenu.component.tsx'
  )

  assert.ok(shared.includes('<div'))
  assert.ok(shared.includes('floating-navigation-menu'))
  assert.ok(shared.includes('{trigger}'))
  assert.ok(shared.includes('{isOpen && children}'))
  assert.ok(account.includes('<FloatingNavigationMenu'))
  assert.ok(account.includes('variant="account"'))
  assert.ok(notifications.includes('<FloatingNavigationMenu'))
  assert.ok(notifications.includes('variant="notifications"'))
  assert.match(account, /trigger=\{[\s\S]*?<Button/)
  assert.match(notifications, /trigger=\{[\s\S]*?<Button/)
})

test('global navigation remains mounted while an authenticated session refreshes', () => {
  const app = readSource('App.tsx')
  const initialization = readSource('useAppInitialization.ts')
  const routes = [
    readSource('Routes/GuestRoute.component.tsx'),
    readSource('Routes/AuthenticatedRoute.component.tsx')
  ].join('\n')

  assert.match(app, /hasAuthenticatedSession && hasProfiles && shouldInitializeAuth/)
  assert.ok(
    initialization.includes(
      'const hasAuthenticatedSession = authQuery.isFetched && Boolean(session)'
    )
  )
  assert.equal(initialization.includes('authQuery.isStale'), false)
  assert.ok(routes.includes('const hasAuthenticatedSession = Boolean(session)'))
  assert.equal(routes.includes('authQuery.isStale'), false)
})
test('auth session query expires and revalidates at the access token expiry', () => {
  const source = readSource('Hooks/Auth/useAuthSession.hook.ts')

  assert.match(source, /staleTime:\s*\(query\)\s*=>/)
  assert.match(source, /query\.state\.data\?\.accessTokenExpiresAt/)
  assert.match(source, /refetchInterval:\s*\(query\)\s*=>/)
  assert.match(source, /refetchIntervalInBackground:\s*true/)
})

test('preference option owns its styles rather than relying on the selector parent', () => {
  const component = readSource(
    'Components/Molecules/PreferenceOption/PreferenceOption.component.tsx'
  )
  const parentStyles = readSource(
    'Components/Organisms/PreferenceSelector/PreferenceSelector.style.scss'
  )
  const optionStyles = readSource(
    'Components/Molecules/PreferenceOption/PreferenceOption.style.scss'
  )

  assert.match(component, /import '\.\/PreferenceOption\.style\.scss'/)
  assert.doesNotMatch(parentStyles, /\.preference-option/)
  assert.match(optionStyles, /&__content/)
  assert.match(optionStyles, /&--selected/)
  assert.match(optionStyles, /:hover/)
})

test('hidden file inputs remain hidden despite the shared input base style', () => {
  const inputStyles = readSource('DesignSystem/Atoms/Input/Input.style.scss')
  const upload = readSource(
    'Components/Molecules/AvatarUploadField/AvatarUploadField.component.tsx'
  )
  const richTextUpload = readSource(
    'Components/Molecules/InsertImageButton/InsertImageButton.component.tsx'
  )

  assert.match(inputStyles, /&\[hidden\]\s*\{\s*display:\s*none/)
  assert.match(upload, /<Input[\s\S]*?hidden[\s\S]*?type="file"/)
  assert.match(richTextUpload, /<Input[\s\S]*?hidden[\s\S]*?type="file"/)
})

test('rich text editing surface has contrast and uses CSS generic font families', () => {
  const editorStyles = readSource(
    'Components/Organisms/RichTextEditor/RichTextEditor.style.scss'
  )
  const toolbar = readSource(
    'Components/Organisms/RichTextToolbar/RichTextToolbar.component.tsx'
  )
  const sanitizer = fs.readFileSync(
    path.resolve(__dirname, '../../back/src/api/domain/rich-text-sanitizer.ts'),
    'utf8'
  )

  assert.match(editorStyles, /\.rsw-ce\s*\{[\s\S]*?background:\s*var\(--color-control-background/)
  for (const family of [
    'serif',
    'sans-serif',
    'monospace',
    'cursive',
    'fantasy',
    'system-ui',
    'ui-serif',
    'ui-sans-serif',
    'ui-monospace',
    'ui-rounded',
    'emoji',
    'math',
    'fangsong'
  ]) {
    assert.ok(toolbar.includes("'" + family + "'"), family)
    assert.ok(sanitizer.includes("'" + family + "'"), family)
  }
})

test('floating navigation and sidebar render as independent sibling components', () => {
  const navigation = readSource(
    'Components/Organisms/FloatingNavigationBar/FloatingNavigationBar.component.tsx'
  )
  const sidebar = readSource(
    'Components/Organisms/FloatingNavigationSidebar/FloatingNavigationSidebar.component.tsx'
  )

  assert.match(navigation, /<div className="floating-navigation"[\s\S]*?<\/div>[\s\S]*?<FloatingNavigationSidebar/)
  assert.doesNotMatch(navigation, /<aside\b/)
  assert.match(sidebar, /<aside/)
  assert.match(sidebar, /<FloatingNavigationLinks/)
})

test('account menu actions use the shared menu button variants', () => {
  const button = readSource('DesignSystem/Atoms/Button/Button.style.scss')
  const account = readSource(
    'Components/Organisms/AccountMenu/AccountMenu.component.tsx'
  )

  assert.match(button, /&--menu[\s\S]*?background: var\(--color-primary\);[\s\S]*?color: #fff;/)
  assert.match(button, /&--menu-danger[\s\S]*?background: var\(--color-error-strong\);[\s\S]*?color: #fff;/)
  assert.match(account, /<ButtonLink[\s\S]*?variation="menu"/)
  assert.match(account, /variation=\{item\.isDanger \? 'menu-danger' : 'menu'\}/)
  assert.doesNotMatch(account, /ProfileSwitcher/)
})

test('topbar search prompt is action-oriented in both supported languages', () => {
  const portuguese = readSource('Locales/pt-BR.ts')
  const english = readSource('Locales/en-US.ts')

  assert.ok(portuguese.includes('SEARCH_PLACEHOLDER: `Insira sua busca`'))
  assert.ok(english.includes('SEARCH_PLACEHOLDER: `Enter your search`'))
})

test('modal close action uses the Design System Button', () => {
  const component = readSource(
    'DesignSystem/Organisms/Modal/Modal.component.tsx'
  )
  const styles = readSource('DesignSystem/Organisms/Modal/Modal.style.scss')

  assert.equal(count(component, /<Button\b/g), 1)
  assert.equal(count(component, /<button\b/g), 0)
  assert.ok(component.includes('variation="icon"'))
  assert.ok(styles.includes('&__close {'))
})


function listSourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      return listSourceFiles(entryPath)
    }

    return /\.tsx?$/.test(entry.name) ? [entryPath] : []
  })
}

test('localized text is used and stored as template strings', () => {
  const portuguese = readSource('Locales/pt-BR.ts')
  const english = readSource('Locales/en-US.ts')
  const translationKeys = [
    ...portuguese.matchAll(/^\s{2}([A-Z][A-Z0-9_]*):/gm)
  ].map((match) => match[1])
  const englishKeys = [
    ...english.matchAll(/^\s{2}([A-Z][A-Z0-9_]*):/gm)
  ].map((match) => match[1])

  assert.deepEqual(englishKeys, translationKeys)

  for (const locale of [portuguese, english]) {
    const templateEntries = [
      ...locale.matchAll(/^\s{2}[A-Z][A-Z0-9_]*:\s*(?:\r?\n\s*)?`/gm)
    ]

    assert.equal(templateEntries.length, translationKeys.length)
    assert.doesNotMatch(
      locale,
      /^\s{2}[A-Z][A-Z0-9_]*:\s*(?:\r?\n\s*)?['"]/m
    )
  }

  const sourceFiles = listSourceFiles(sourceRoot).filter(
    (filePath) =>
      !filePath.includes(`${path.sep}Locales${path.sep}`) &&
      !filePath.endsWith('.stories.tsx')
  )
  const knownKeys = new Set(translationKeys)
  const usedKeys = new Set()

  for (const filePath of sourceFiles) {
    const source = fs.readFileSync(filePath, 'utf8')
    const scriptKind = filePath.endsWith('.tsx')
      ? typescript.ScriptKind.TSX
      : typescript.ScriptKind.TS
    const sourceFile = typescript.createSourceFile(
      filePath,
      source,
      typescript.ScriptTarget.Latest,
      true,
      scriptKind
    )

    function visit(node) {
      if (
        (typescript.isIdentifier(node) ||
          typescript.isStringLiteralLike(node)) &&
        knownKeys.has(node.text)
      ) {
        usedKeys.add(node.text)
      }

      typescript.forEachChild(node, visit)
    }

    visit(sourceFile)
  }

  const unusedKeys = translationKeys.filter((key) => !usedKeys.has(key))

  assert.deepEqual(
    unusedKeys,
    [],
    `Unused localized text: ${unusedKeys.join(', ')}`
  )
})

test('direct string constants use template strings', () => {
  const violations = []

  for (const filePath of listSourceFiles(sourceRoot)) {
    const source = fs.readFileSync(filePath, 'utf8')
    const scriptKind = filePath.endsWith('.tsx')
      ? typescript.ScriptKind.TSX
      : typescript.ScriptKind.TS
    const sourceFile = typescript.createSourceFile(
      filePath,
      source,
      typescript.ScriptTarget.Latest,
      true,
      scriptKind
    )

    function visit(node) {
      if (
        typescript.isVariableDeclaration(node) &&
        node.initializer &&
        typescript.isStringLiteral(node.initializer) &&
        typescript.isVariableDeclarationList(node.parent) &&
        (node.parent.flags & typescript.NodeFlags.Const) !== 0
      ) {
        const position = sourceFile.getLineAndCharacterOfPosition(
          node.initializer.getStart(sourceFile)
        )
        violations.push(
          `${path.relative(sourceRoot, filePath)}:${position.line + 1}`
        )
      }

      typescript.forEachChild(node, visit)
    }

    visit(sourceFile)
  }

  assert.deepEqual(violations, [])
})


test('global navigation renders inside the root before route content and remains sticky', () => {
  const app = readSource('App.tsx')
  const component = readSource(
    'Components/Organisms/FloatingNavigationBar/FloatingNavigationBar.component.tsx'
  )
  const styles = readSource(
    'Components/Organisms/FloatingNavigationBar/FloatingNavigationBar.style.scss'
  )
  const navigationPosition = app.indexOf('<FloatingNavigationBar')
  const routesPosition = app.indexOf('<AppRoutes')

  assert.ok(navigationPosition >= 0)
  assert.ok(routesPosition > navigationPosition)
  assert.doesNotMatch(component, /createPortal|react-dom/)
  assert.match(styles, /\.floating-navigation\s*\{\s*position:\s*sticky;[\s\S]*?top:\s*0;/)
})
