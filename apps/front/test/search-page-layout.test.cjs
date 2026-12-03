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
