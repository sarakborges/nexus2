const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')
const page = fs.readFileSync(
  path.join(sourceRoot, 'Pages/SearchPage/SearchPage.component.tsx'),
  'utf8'
)
const globalSidebar = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Organisms/FloatingNavigationSidebar/FloatingNavigationSidebar.style.scss'
  ),
  'utf8'
)

test('search page uses the shared social layout and retains its global sidebar offset class', () => {
  assert.ok(page.includes('<SocialPageLayout className="search-page">'))
  assert.ok(page.includes('className="social-page__content-stack"'))
  assert.ok(!page.includes('SearchPage.style.scss'))
  assert.ok(
    !fs.existsSync(
      path.join(sourceRoot, 'Pages/SearchPage/SearchPage.style.scss')
    )
  )
  assert.ok(globalSidebar.includes('.search-page'))
})

test('search results place the shared navigation search beside sorting controls', () => {
  const panel = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/SearchResultsPanel/SearchResultsPanel.component.tsx'
    ),
    'utf8'
  )
  const styles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/SearchResultsPanel/SearchResultsPanel.style.scss'
    ),
    'utf8'
  )
  const searchFormStyles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.style.scss'
    ),
    'utf8'
  )

  assert.ok(panel.includes('<FloatingNavigationSearch variant="page" />'))
  assert.match(styles, /\.search-results-panel__controls\s*\{[\s\S]*?display:\s*flex/)
  assert.match(
    searchFormStyles,
    /\.floating-navigation__search-form--page\s*\{[\s\S]*?margin-left:\s*0/
  )
})
test('search results render as one vertical list without result action controls', () => {
  const styles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/SearchResultsPanel/SearchResultsPanel.style.scss'
    ),
    'utf8'
  )
  const item = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/SearchResultItem/SearchResultItem.component.tsx'
    ),
    'utf8'
  )

  assert.match(
    styles,
    /\.search-results-panel__results\s*\{[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)/
  )
  assert.doesNotMatch(item, /<Button|<ButtonLink/)
})

test('profile and community discovery links use readable segmented search URLs', () => {
  const pages = [
    {
      path: 'Pages/ProfileFriendsPage/ProfileFriendsPage.component.tsx',
      href: '${ROUTES.search}/profiles/1'
    },
    {
      path: 'Pages/CommunitiesPage/CommunitiesPage.component.tsx',
      href: '${ROUTES.search}/communities/1'
    },
    {
      path: 'Pages/ProfileCommunitiesPage/ProfileCommunitiesPage.component.tsx',
      href: '${ROUTES.search}/communities/1'
    }
  ]

  for (const page of pages) {
    const source = fs.readFileSync(path.join(sourceRoot, page.path), 'utf8')
    assert.ok(source.includes(page.href), page.path)
    assert.doesNotMatch(source, /ROUTES\.search\?scope=/, page.path)
  }
})

test('search item styles are owned by the item and not overridden by the results panel', () => {
  const panelStyles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Organisms/SearchResultsPanel/SearchResultsPanel.style.scss'
    ),
    'utf8'
  )
  const itemStyles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/SearchResultItem/SearchResultItem.style.scss'
    ),
    'utf8'
  )
  const searchForm = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.component.tsx'
    ),
    'utf8'
  )
  const searchFormStyles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.style.scss'
    ),
    'utf8'
  )

  assert.equal(panelStyles.includes('\n.search-result {'), false)
  assert.ok(itemStyles.includes('&__avatar'))
  assert.ok(itemStyles.includes('object-fit: contain'))
  assert.ok(itemStyles.includes('&__name'))
  assert.ok(searchForm.includes("variant = 'navigation'"))
  assert.ok(searchForm.includes('floating-navigation__search-form--page'))
  assert.ok(searchFormStyles.includes('.floating-navigation__search-form--page'))
})


test('floating navigation search uses a 40px form and keeps its border on the input', () => {
  const component = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.component.tsx'
    ),
    'utf8'
  )
  const styles = fs.readFileSync(
    path.join(
      sourceRoot,
      'Components/Molecules/FloatingNavigationSearch/FloatingNavigationSearch.style.scss'
    ),
    'utf8'
  )

  assert.ok(styles.includes('height: 40px'))
  assert.ok(styles.includes('border: 0'))
  assert.ok(styles.includes('.floating-navigation__search-input-control'))
  assert.ok(component.includes('className="floating-navigation__search-input-control"'))
  assert.ok(component.includes('<Input'))
})
