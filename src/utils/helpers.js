/**
 * Utility helpers for Snakefat Homepage
 */

/**
 * Navigates to an external URL — opens in a new tab.
 * @param {string} url
 */
export function navigateToSite(url) {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Returns a fallback image path if the provided src is missing.
 * @param {string} src
 * @returns {string}
 */
export function getImageSrc(src) {
  return src || '/assets/images/snakefat-shield.png';
}

/**
 * Formats the site tag for display (capitalised label).
 * @param {string} tag
 * @returns {string}
 */
export function formatTag(tag) {
  if (!tag) return '';
  return tag.toUpperCase();
}
