const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')
const links = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Organisms/FloatingNavigationLinks/FloatingNavigationLinks.style.scss'
  ),
  'utf8'
)
const sidebar = fs.readFileSync(
  path.join(
    sourceRoot,
    'Components/Organisms/FloatingNavigationSidebar/FloatingNavigationSidebar.style.scss'
  ),
  'utf8'
)

test('collapsed sidebar links use a fixed square hit area and centered icons', () => {
  const collapsed = links.slice(
    links.indexOf('.floating-navigation-sidebar.is-collapsed &__sidebar-link {'),
    links.indexOf('\n  }', links.indexOf('.floating-navigation-sidebar.is-collapsed &__sidebar-link {')) + 4
  )

  assert.match(collapsed, /width:\s*46px/)
  assert.match(collapsed, /height:\s*46px/)
  assert.match(collapsed, /flex:\s*0 0 46px/)
  assert.match(collapsed, /justify-content:\s*center/)
  assert.match(collapsed, /margin-inline:\s*auto/)
  assert.match(collapsed, /padding:\s*0/)
})

test('sidebar uses equal top and bottom vertical padding', () => {
  assert.match(
    sidebar,
    /padding:\s*var\(--nexus-space-4\) var\(--nexus-space-3\);/
  )
  assert.doesNotMatch(
    sidebar,
    /padding:\s*var\(--nexus-space-4\) var\(--nexus-space-3\) var\(--nexus-space-6\)/
  )
})
