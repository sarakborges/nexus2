import type { CommunityForumTopicDetail } from '@nexus/common'

import sanitizeHtml = require('sanitize-html')

const colorValue =
  /^(?:#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\)|[a-z]{1,20})$/i
const managedEditorImageSource =
  /^\/api\/uploads\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/content$/i

const cssNumber = '(?:\\d+(?:\\.\\d+)?|\\.\\d+)'
const cssLength =
  '(?:0|' + cssNumber + '(?:px|pt|em|rem|%|vw|vh|vmin|vmax|ch|ex))'
const cssSignedLength =
  '(?:0|[+-]?' + cssNumber + '(?:px|pt|em|rem|%|vw|vh|vmin|vmax|ch|ex))'
const cssMarginLength = '(?:auto|' + cssSignedLength + ')'
const cssSize =
  '^(?:auto|none|min-content|max-content|fit-content|stretch|' +
  cssLength +
  ')
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?!.*(?:url|expression|attr)\\s*\\()(?:none|transparent|'
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssMarginList, 'i')],
    'margin-top': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-right': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-bottom': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-left': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-inline': [new RegExp(cssMarginPair, 'i')],
    'margin-inline-start': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-inline-end': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-block': [new RegExp(cssMarginPair, 'i')],
    'margin-block-start': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],
    'margin-block-end': [new RegExp('^' + cssMarginLength + '

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
, 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssLengthList =
  '^' + cssLength + '(?:\\s+' + cssLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTwoLengths =
  '^' + cssLength + '(?:\\s+' + cssLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginList =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + '){0,3}
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssMarginPair =
  '^' + cssMarginLength + '(?:\\s+' + cssMarginLength + ')?
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssPositiveLength =
  '^(?:0|' + cssNumber + '(?:px|pt|em|rem))
const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}

const cssTrackList =
  /^(?!.*(?:url|expression|attr)\s*\()[a-z0-9.%\s,()+-]+$/i
const cssBorderStyle =
  /^(?:(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)\s*){1,4}$/i
const cssBorderWidth =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem))\s*){1,4}$/i
const cssBorderShorthand =
  /^(?:(?:thin|medium|thick|0|\d+(?:\.\d+)?(?:px|pt|em|rem)|none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|#[0-9a-f]{3,8}|[a-z]{1,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%+\-/]+\))\s*){1,3}$/i
const cssAspectRatio = /^(?:auto|\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)$/i
const cssDisplay = /^(?:inline|block|inline-block|flex|grid)$/i
const cssBackground = new RegExp(
  '^(?:none|transparent|' +
    colorValue.source.slice(1, -1) +
    '|(?:linear|radial|conic)-gradient\\([#a-z0-9\\s.,%()+*\\-/]+\\))$',
  'i'
)

const allowedStyles: NonNullable<sanitizeHtml.IOptions['allowedStyles']> = {
  '*': {
    color: [colorValue],
    'background-color': [colorValue],
    background: [cssBackground],
    'font-size': [
      /^(?:xx-small|x-small|small|medium|large|x-large|xx-large|smaller|larger|(?:0|[1-9]\d?)(?:\.\d+)?(?:px|pt|em|rem|%)?)$/i
    ],
    'font-weight': [/^(?:normal|bold|bolder|lighter|[1-9]00)$/i],
    'font-family': [
      /^(?:serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|Arial|Verdana|Georgia|Times New Roman|Courier New|Trebuchet MS)$/i
    ],
    'font-style': [/^(?:normal|italic|oblique)$/i],
    'text-decoration': [/^(?:none|underline|line-through|overline)$/i],
    'text-align': [/^(?:left|right|center|justify|start|end)$/i],
    'line-height': [/^(?:normal|(?:0|[1-5](?:\.\d+)?)(?:px|pt|em|rem|%)?)$/i],
    'letter-spacing': [/^(?:normal|[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|pt|em|rem))$/i],
    'vertical-align': [
      /^(?:baseline|sub|super|top|middle|bottom|text-top|text-bottom)$/i
    ],
    'text-transform': [/^(?:none|capitalize|uppercase|lowercase)$/i],
    'white-space': [/^(?:normal|pre|pre-wrap|pre-line|nowrap)$/i],

    padding: [new RegExp(cssLengthList, 'i')],
    'padding-top': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-right': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-left': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline': [new RegExp(cssTwoLengths, 'i')],
    'padding-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block': [new RegExp(cssTwoLengths, 'i')],
    'padding-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'padding-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    margin: [new RegExp(cssLengthList, 'i')],
    'margin-top': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-right': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-bottom': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-left': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline': [new RegExp(cssTwoLengths, 'i')],
    'margin-inline-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-inline-end': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block': [new RegExp(cssTwoLengths, 'i')],
    'margin-block-start': [new RegExp('^' + cssLength + '$', 'i')],
    'margin-block-end': [new RegExp('^' + cssLength + '$', 'i')],

    display: [cssDisplay],
    flex: [/^(?:none|auto|initial|(?:\d+(?:\.\d+)?)(?:\s+(?:\d+(?:\.\d+)?|auto|content|0|[\d.]+(?:px|pt|em|rem|%)))?)$/i],
    'flex-direction': [/^(?:row|row-reverse|column|column-reverse)$/i],
    'flex-wrap': [/^(?:nowrap|wrap|wrap-reverse)$/i],
    'flex-flow': [/^(?:(?:row|row-reverse|column|column-reverse)(?:\s+(?:nowrap|wrap|wrap-reverse))?|(?:nowrap|wrap|wrap-reverse)(?:\s+(?:row|row-reverse|column|column-reverse))?)$/i],
    'flex-grow': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-shrink': [/^(?:0|[1-9]\d*)(?:\.\d+)?$/],
    'flex-basis': [new RegExp('^(?:auto|content|min-content|max-content|' + cssLength + ')$', 'i')],
    order: [/^-?\d+$/],
    'justify-content': [/^(?:normal|start|end|center|left|right|flex-start|flex-end|space-between|space-around|space-evenly|stretch)$/i],
    'justify-items': [/^(?:normal|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'justify-self': [/^(?:auto|start|end|center|left|right|baseline|stretch|self-start|self-end)$/i],
    'align-content': [/^(?:normal|start|end|center|flex-start|flex-end|space-between|space-around|space-evenly|stretch|baseline)$/i],
    'align-items': [/^(?:normal|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'align-self': [/^(?:auto|start|end|center|flex-start|flex-end|baseline|stretch)$/i],
    'place-content': [/^(?:normal|start|end|center|space-between|space-around|space-evenly|stretch)(?:\s+(?:normal|start|end|center|space-between|space-around|space-evenly|stretch))?$/i],
    'place-items': [/^(?:normal|start|end|center|baseline|stretch)(?:\s+(?:normal|start|end|center|baseline|stretch))?$/i],
    'place-self': [/^(?:auto|start|end|center|baseline|stretch)(?:\s+(?:auto|start|end|center|baseline|stretch))?$/i],
    gap: [new RegExp(cssTwoLengths, 'i')],
    'row-gap': [new RegExp('^' + cssLength + '$', 'i')],
    'column-gap': [new RegExp('^' + cssLength + '$', 'i')],

    'grid-template-columns': [cssTrackList],
    'grid-template-rows': [cssTrackList],
    'grid-auto-columns': [cssTrackList],
    'grid-auto-rows': [cssTrackList],
    'grid-template-areas': [/^(?:"[a-z0-9_.\s]+"\s*)+$/i],
    'grid-auto-flow': [/^(?:row|column|dense|row dense|column dense)$/i],
    'grid-column': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-row': [/^(?:auto|span\s+\d+|\d+(?:\s*\/\s*(?:span\s+)?\d+)?|[a-z][a-z0-9_-]*)$/i],
    'grid-area': [/^(?:auto|[a-z][a-z0-9_-]*|\d+(?:\s*\/\s*\d+){0,3})$/i],

    'aspect-ratio': [cssAspectRatio],
    width: [new RegExp(cssSize, 'i')],
    height: [new RegExp(cssSize, 'i')],
    'min-width': [new RegExp(cssSize, 'i')],
    'max-width': [new RegExp(cssSize, 'i')],
    'min-height': [new RegExp(cssSize, 'i')],
    'max-height': [new RegExp(cssSize, 'i')],

    border: [cssBorderShorthand],
    'border-top': [cssBorderShorthand],
    'border-right': [cssBorderShorthand],
    'border-bottom': [cssBorderShorthand],
    'border-left': [cssBorderShorthand],
    'border-width': [cssBorderWidth],
    'border-top-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-right-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-bottom-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-left-width': [new RegExp('^(?:thin|medium|thick|0|' + cssPositiveLength.slice(1, -1) + ')$', 'i')],
    'border-style': [cssBorderStyle],
    'border-top-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-right-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-bottom-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-left-style': [/^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i],
    'border-color': [colorValue],
    'border-top-color': [colorValue],
    'border-right-color': [colorValue],
    'border-bottom-color': [colorValue],
    'border-left-color': [colorValue],
    'border-radius': [new RegExp('^' + cssLength + '(?:\\s+' + cssLength + '){0,3}(?:\\s*\\/\\s*' + cssLength + '(?:\\s+' + cssLength + '){0,3})?$', 'i')],
    'border-top-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-top-right-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-left-radius': [new RegExp('^' + cssLength + '$', 'i')],
    'border-bottom-right-radius': [new RegExp('^' + cssLength + '$', 'i')],

    overflow: [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-x': [/^(?:visible|hidden|clip|scroll|auto)$/i],
    'overflow-y': [/^(?:visible|hidden|clip|scroll|auto)$/i],

    'table-layout': [/^(?:auto|fixed)$/i],
    'border-collapse': [/^(?:collapse|separate)$/i],
    'border-spacing': [new RegExp(cssTwoLengths, 'i')],
    'caption-side': [/^(?:top|bottom|block-start|block-end)$/i]
  }
}

const legacyFontSizes: Record<string, string> = {
  '1': '10px',
  '2': '12px',
  '3': '14px',
  '4': '16px',
  '5': '18px',
  '6': '24px',
  '7': '32px'
}

const allowedFontFamilies = new Map([
  ['serif', 'serif'],
  ['sans-serif', 'sans-serif'],
  ['monospace', 'monospace'],
  ['cursive', 'cursive'],
  ['fantasy', 'fantasy'],
  ['system-ui', 'system-ui'],
  ['ui-serif', 'ui-serif'],
  ['ui-sans-serif', 'ui-sans-serif'],
  ['ui-monospace', 'ui-monospace'],
  ['ui-rounded', 'ui-rounded'],
  ['emoji', 'emoji'],
  ['math', 'math'],
  ['fangsong', 'fangsong'],
  ['arial', 'Arial'],
  ['verdana', 'Verdana'],
  ['georgia', 'Georgia'],
  ['times new roman', 'Times New Roman'],
  ['courier new', 'Courier New'],
  ['trebuchet ms', 'Trebuchet MS']
])

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'del',
    'div',
    'em',
    'font',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    's',
    'small',
    'span',
    'strong',
    'sub',
    'sup',
    'u',
    'ul',
    'table',
    'caption',
    'colgroup',
    'col',
    'thead',
    'tbody',
    'tfoot',
    'tr',
    'th',
    'td'
  ],
  allowedAttributes: {
    '*': ['style'],
    a: ['href', 'title'],
    font: ['face', 'size'],
    img: ['src', 'alt', 'title'],
    col: ['span'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope']
  },
  allowedStyles,
  transformTags: {
    font: (_tagName, attributes) => {
      const styles: string[] = []
      const family = attributes.face?.trim().toLowerCase()
      const safeFamily = family ? allowedFontFamilies.get(family) : undefined
      const size = attributes.size
        ? legacyFontSizes[attributes.size]
        : undefined

      if (safeFamily) styles.push(`font-family:${safeFamily}`)
      if (size) styles.push(`font-size:${size}`)

      const attribs: Record<string, string> = {}
      if (styles.length) attribs.style = styles.join(';')

      return {
        tagName: 'span',
        attribs
      }
    },
    img: (_tagName, attributes) => {
      const src = attributes.src?.trim()
      if (!src || !managedEditorImageSource.test(src)) {
        return { tagName: 'span', attribs: {} }
      }
      return { tagName: 'img', attribs: { ...attributes, src } }
    }
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: {
    img: []
  },
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  nonTextTags: [
    'style',
    'script',
    'textarea',
    'option',
    'xmp',
    'iframe',
    'object',
    'embed',
    'svg',
    'math',
    'template',
    'noscript',
    'noembed',
    'noframes'
  ],
  nestingLimit: 20
}

export function sanitizeRichText(value: string): string {
  return sanitizeHtml(
    typeof value === 'string' ? value : '',
    sanitizerOptions
  ).trim()
}

export function sanitizeRichTextItems<T extends { content: string }>(
  items: readonly T[]
): T[] {
  return items.map((item) => ({
    ...item,
    content: sanitizeRichText(item.content ?? '')
  }))
}

export function sanitizeRichTextPage<
  T extends { items: Array<{ content: string }> }
>(page: T): T {
  return {
    ...page,
    items: sanitizeRichTextItems(page.items)
  } as T
}

export function sanitizeCommunityForumTopicDetail(
  detail: CommunityForumTopicDetail
): CommunityForumTopicDetail {
  return {
    ...detail,
    topic: {
      ...detail.topic,
      content: sanitizeRichText(detail.topic.content ?? '')
    },
    replies: sanitizeRichTextPage(detail.replies)
  }
}

export function getRichTextPlainText(value: string): string {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .trim()
}
