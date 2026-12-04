const test = require('node:test')
const assert = require('node:assert/strict')
const {
  getRichTextPlainText,
  sanitizeRichText
} = require('../dist/api/domain/rich-text-sanitizer.js')

test('keeps rich text formatting and managed upload images', () => {
  const imageReference =
    '/api/uploads/123e4567-e89b-42d3-a456-426614174000/content'
  const clean = sanitizeRichText(
    '<p class="external" style="color:#123;font-weight:bold;text-align:center">' +
      '<strong>Hello</strong> <a href="https://example.com" title="Example">world</a>' +
      '<img src="' +
      imageReference +
      '" alt="Avatar" onerror="alert(1)">' +
      '</p>'
  )

  assert.match(clean, /<strong>Hello<\/strong>/)
  assert.match(clean, /href="https:\/\/example\.com"/)
  assert.ok(clean.includes('src="' + imageReference + '"'))
  assert.match(clean, /alt="Avatar"/)
  assert.match(clean, /style="[^"]*color:#123/)
  assert.match(clean, /font-weight:bold/)
  assert.match(clean, /text-align:center/)
  assert.doesNotMatch(clean, /class=|onerror=/i)
})

test('strips active content, embedded documents, and style or script blocks', () => {
  const clean = sanitizeRichText(
    '<p>Visible text</p>' +
      '<script>alert(1)</script>' +
      '<style>.external { display:none }</style>' +
      '<iframe src="https://evil.example">embedded fallback</iframe>' +
      '<object>object fallback</object>'
  )

  assert.match(clean, /Visible text/)
  assert.doesNotMatch(
    clean,
    /alert\(1\)|external|embedded fallback|object fallback/i
  )
  assert.doesNotMatch(clean, /<script|<style|<iframe|<object/i)
})

test('preserves supported sizing and spacing while removing unsafe declarations and attributes', () => {
  const clean = sanitizeRichText(
    '<p class="layout" id="target" ' +
      'style="color:#123;background-color:rgb(1, 2, 3);font-size:18px;' +
      'position:fixed;display:none;visibility:hidden;z-index:9999;opacity:0;' +
      'width:100vw;margin:999px;background-image:url(https://evil.example/a.png)">' +
      'Text</p>'
  )

  assert.match(clean, /color:#123/)
  assert.match(clean, /background-color:rgb\(1, 2, 3\)/)
  assert.match(clean, /font-size:18px/)
  assert.match(clean, /width:100vw/)
  assert.match(clean, /margin:999px/)
  assert.doesNotMatch(
    clean,
    /class=|id=|position:|display:none|visibility|z-index|opacity|background-image|url\(/i
  )
})

test('rejects unsafe link and image schemes', () => {
  const clean = sanitizeRichText(
    '<a href="javascript:alert(1)" onclick="run()">unsafe link</a>' +
      '<img src="javascript:alert(1)" onerror="run()" alt="unsafe image">'
  )

  assert.doesNotMatch(
    clean,
    /href="javascript:|src="javascript:|onclick=|onerror=/i
  )
  assert.match(clean, /unsafe link/)
})

test('extracts text for backend character-limit validation', () => {
  assert.equal(
    getRichTextPlainText('<p>Hello&nbsp;<strong>Nexus</strong></p>'),
    'Hello Nexus'
  )
})

test('preserves internal Nexus upload references in image src attributes', () => {
  const id = '123e4567-e89b-42d3-a456-426614174000'
  const reference = '/api/uploads/' + id + '/content'
  const clean = sanitizeRichText(
    '<p><img src="' + reference + '" alt="Uploaded"></p>'
  )

  assert.ok(clean.includes('src="' + reference + '"'))
  assert.match(clean, /alt="Uploaded"/)
})


test('preserves the generic CSS font family keywords offered by the editor', () => {
  const families = [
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
  ]
  const clean = sanitizeRichText(
    families
      .map((family) => '<span style="font-family:' + family + '">' + family + '</span>')
      .join('')
  )

  for (const family of families) {
    assert.ok(clean.includes('font-family:' + family), family)
  }
})

test('preserves layout, spacing, dimensions and border styles from the rich text editor', () => {
  const clean = sanitizeRichText(
    '<div style="' +
      'padding:12px 8px 6px;padding-inline:10px;' +
      'margin:-8px 0;margin-top:-12px;' +
      'background:linear-gradient(90deg, #fff, #123);' +
      'letter-spacing:-.02em;display:inline-block;' +
      'aspect-ratio:16 / 9;width:100%;height:auto;' +
      'border:1px solid #123;border-radius:8px;overflow:hidden">' +
      'Styled content</div>'
  )

  for (const declaration of [
    'padding:12px 8px 6px',
    'padding-inline:10px',
    'margin:-8px 0',
    'margin-top:-12px',
    'background:linear-gradient(90deg, #fff, #123)',
    'letter-spacing:-.02em',
    'display:inline-block',
    'aspect-ratio:16 / 9',
    'width:100%',
    'height:auto',
    'border:1px solid #123',
    'border-radius:8px',
    'overflow:hidden'
  ]) {
    assert.ok(clean.includes(declaration), declaration + ' should be preserved')
  }
})

test('preserves flex and grid layout declarations', () => {
  const clean = sanitizeRichText(
    '<div style="' +
      'display:flex;flex:1 1 auto;flex-direction:column;flex-wrap:wrap;' +
      'flex-basis:0;flex-grow:1;flex-shrink:0;justify-content:space-between;' +
      'align-items:center;gap:8px 12px;order:2">' +
      'Flex</div>' +
      '<section style="' +
      'display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));' +
      'grid-template-rows:auto 1fr;grid-auto-flow:row;grid-column:1 / 3;' +
      'grid-row:span 2;grid-area:main;place-items:center;' +
      'row-gap:12px;column-gap:8px">' +
      'Grid</div>'
  )

  for (const declaration of [
    'display:flex',
    'flex:1 1 auto',
    'flex-direction:column',
    'flex-wrap:wrap',
    'flex-basis:0',
    'flex-grow:1',
    'flex-shrink:0',
    'justify-content:space-between',
    'align-items:center',
    'gap:8px 12px',
    'order:2',
    'display:grid',
    'grid-template-columns:repeat(2, minmax(0, 1fr))',
    'grid-template-rows:auto 1fr',
    'grid-auto-flow:row',
    'grid-column:1 / 3',
    'grid-row:span 2',
    'grid-area:main',
    'place-items:center',
    'row-gap:12px',
    'column-gap:8px'
  ]) {
    assert.ok(clean.includes(declaration), declaration + ' should be preserved')
  }
})

test('preserves semantic HTML tables and safe table layout styles', () => {
  const clean = sanitizeRichText(
    '<table style="width:100%;border-collapse:collapse;table-layout:fixed">' +
      '<caption>Summary</caption>' +
      '<thead><tr><th scope="col">Name</th><th scope="col">Value</th></tr></thead>' +
      '<tbody><tr><td colspan="2" style="padding:8px;border:1px solid #123">Cell</td></tr></tbody>' +
      '</table>'
  )

  assert.match(clean, /<table style="[^"]*width:100%/)
  assert.match(clean, /border-collapse:collapse/)
  assert.match(clean, /table-layout:fixed/)
  assert.match(clean, /<caption>Summary<\/caption>/)
  assert.match(clean, /<thead>/)
  assert.match(clean, /<th scope="col">Name<\/th>/)
  assert.match(clean, /<td colspan="2" style="[^"]*padding:8px/)
  assert.match(clean, /<\/tbody><\/table>/)
})

test('allows negative margins but rejects negative padding and executable CSS values', () => {
  const clean = sanitizeRichText(
    '<div style="' +
      'margin:-16px -8px;padding:-12px;' +
      'background:url(https://evil.example/image.png);' +
      'display:none;position:fixed;overflow:expression(alert(1));' +
      'width:expression(alert(1))">' +
      'Safe text</div>'
  )

  assert.match(clean, /margin:-16px -8px/)
  assert.doesNotMatch(
    clean,
    /padding:-12px|background:url|display:none|position:fixed|expression|evil\.example/i
  )
  assert.match(clean, /Safe text/)
})

test('preserves grid shorthand and logical border variants', () => {
  const clean = sanitizeRichText(
    '<div style="' +
      'grid:auto-flow / 1fr 1fr;' +
      'grid-template:"header header" auto / 1fr 2fr;' +
      'grid-column-start:1;grid-column-end:3;' +
      'grid-row-start:span 2;grid-row-end:4;' +
      'border-inline:1px solid #123;' +
      'border-inline-start-width:2px;' +
      'border-block-end-style:dashed;' +
      'border-block-color:#456">' +
      'Layout</div>'
  )

  for (const declaration of [
    'grid:auto-flow / 1fr 1fr',
    'grid-template:"header header" auto / 1fr 2fr',
    'grid-column-start:1',
    'grid-column-end:3',
    'grid-row-start:span 2',
    'grid-row-end:4',
    'border-inline:1px solid #123',
    'border-inline-start-width:2px',
    'border-block-end-style:dashed',
    'border-block-color:#456'
  ]) {
    assert.ok(clean.includes(declaration), declaration + ' should be preserved')
  }
})
