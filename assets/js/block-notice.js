const { __ } = wp.i18n;

// Core's "file too large" messages in the block editor, old and current wording.
// Since WP 6.7 the media-utils message starts with "%s: " (the file name), and
// the upload-media package (WP 7.2) has its own wording.
const BFU_SIZE_ERRORS = [
  'This file exceeds the maximum upload size for this site.',
  '%s: This file exceeds the maximum upload size for this site.',
  '"%s" exceeds the maximum upload size.',
];

function BFUGettextFilter( translation, text, domain ) {
  if ( BFU_SIZE_ERRORS.indexOf( text ) === -1 ) {
    return translation;
  }

  const hint = __( 'To upload larger files use the upload tab via the Media Library link.', 'tuxedo-big-file-uploads' );

  // The "%s" strings go through sprintf(), so escape any % in the hint for those.
  return translation + ' ' + ( text.indexOf( '%s' ) === -1 ? hint : hint.replace( /%/g, '%%' ) );
}

wp.hooks.addFilter(
  'i18n.gettext',
  'infinite-uploads/bfu/upload-notice',
  BFUGettextFilter
);
