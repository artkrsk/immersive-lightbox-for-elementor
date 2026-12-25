/**
 * What zoom means in this lightbox: 'fill' opens image slides covering the
 * viewport and a click toggles out to fit; 'fit' opens them fully visible and a
 * click zooms in; 'off' opens them fully visible and nothing zooms. Video and
 * html slides are fit-only in every mode.
 */
export type TZoomMode = 'fill' | 'fit' | 'off'
