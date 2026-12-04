const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const ts = require('typescript')

const routesPath = path.resolve(__dirname, '../src/Routes/AppRoutes.component.tsx')
const source = fs.readFileSync(routesPath, 'utf8')
const sourceFile = ts.createSourceFile(
  routesPath,
  source,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.TSX
)

function getJsxOpening(node) {
  if (ts.isJsxElement(node)) return node.openingElement
  if (ts.isJsxSelfClosingElement(node)) return node
  return null
}

function getTagName(node) {
  return node.tagName.getText(sourceFile)
}

function getAttributeExpression(opening, attributeName) {
  const attribute = opening.attributes.properties.find(
    (property) =>
      ts.isJsxAttribute(property) &&
      property.name.getText(sourceFile) === attributeName
  )
  if (
    !attribute ||
    !attribute.initializer ||
    !ts.isJsxExpression(attribute.initializer)
  ) {
    return null
  }
  return attribute.initializer.expression?.getText(sourceFile) ?? null
}

function getElementComponent(opening) {
  const attribute = opening.attributes.properties.find(
    (property) =>
      ts.isJsxAttribute(property) &&
      property.name.getText(sourceFile) === 'element'
  )
  if (
    !attribute ||
    !attribute.initializer ||
    !ts.isJsxExpression(attribute.initializer)
  ) {
    return null
  }

  const expression = attribute.initializer.expression
  if (!expression) return null
  if (ts.isJsxElement(expression)) return getTagName(expression.openingElement)
  if (ts.isJsxSelfClosingElement(expression)) return getTagName(expression)
  return null
}

function findRoute(pathExpression) {
  const matches = []

  function visit(node, routeAncestors = []) {
    const opening = getJsxOpening(node)
    let nextAncestors = routeAncestors

    if (opening) {
      const tagName = getTagName(opening)
      if (tagName === 'Route') {
        if (getAttributeExpression(opening, 'path') === pathExpression) {
          matches.push(routeAncestors)
        }
        nextAncestors = [...routeAncestors, getElementComponent(opening)]
      }
    }

    ts.forEachChild(node, (child) => visit(child, nextAncestors))
  }

  visit(sourceFile)
  return matches
}

test('the communities directory is behind authentication and an active-profile guard', () => {
  const matches = findRoute('ROUTES.communities')

  assert.equal(
    matches.length,
    1,
    'the communities route should be registered exactly once'
  )
  assert.ok(
    matches[0].includes('AuthenticatedRoute'),
    'the route must be nested inside AuthenticatedRoute'
  )
  assert.ok(
    matches[0].includes('ProfileRequiredRoute'),
    'the route must require an active profile before loading profile-owned communities'
  )
})

test('public community discovery remains available through search', () => {
  const matches = findRoute('`${ROUTES.search}/:scope?/:page?`')

  assert.equal(
    matches.length,
    1,
    'the search route should be registered exactly once'
  )
  assert.equal(matches[0].includes('AuthenticatedRoute'), false)
  assert.equal(matches[0].includes('ProfileRequiredRoute'), false)
})
