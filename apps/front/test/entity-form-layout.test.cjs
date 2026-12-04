const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')

const sourceRoot = path.resolve(__dirname, '../src')

function readSource(relativePath) {
  return fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8')
}

test('entity name and address share a three-column row while rich text spans the row', () => {
  const fields = readSource(
    'Components/Organisms/EntityDetailsFields/EntityDetailsFields.component.tsx'
  )
  const styles = readSource(
    'Components/Templates/EntityFormPageLayout/EntityFormPageLayout.style.scss'
  )

  assert.ok(fields.includes('entity-form-page__card--details'))
  assert.match(
    styles,
    /entity-form-page__card--details\s*\{[\s\S]*?grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/
  )
  assert.match(
    styles,
    /> \.form-field:nth-child\(3\)\s*\{\s*grid-column:\s*1 \/ -1/
  )
  assert.match(
    styles,
    /@media \(max-width:\s*680px\)[\s\S]*?grid-template-columns:\s*minmax\(0,\s*1fr\)/
  )
})
