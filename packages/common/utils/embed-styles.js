/**
 * Industrial Media styling for `@mindful-web/marko-newsletters/utils/parse-embedded-media`, e.g.
 * `parseEmbeddedMedia(body, Object.assign({}, embedStyles, { maxWidth: 610 }))`.
 * (Marko 4 templates reject object spread.)
 */
module.exports = {
  wrapperStyle: { margin: '0 0 16px 0' },
  captionStyle: {
    'font-size': '13px',
    'line-height': '18px',
    color: '#666666',
    'padding-top': '6px',
  },
};
