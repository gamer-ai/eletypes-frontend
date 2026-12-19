import { createGlobalStyle } from "styled-components";

/**
 * EditorialStyles — the editorial design-language chrome.
 *
 * Mounted when the active theme carries `chrome: "editorial"`
 * (see src/services/editorialChrome.js). Everything is scoped under
 * `body.editorial`, so all other themes are untouched.
 *
 * Colors are derived from the active theme (paper = background, ink = text,
 * muted = textTypeBox, accent = stats), so every theme in the family gets
 * the same design language in its own palette.
 *
 * Design language:
 *  - Typography-led: theme grotesque stack, tight display tracking, micro uppercase labels
 *  - Hairline 1px rules instead of shadows / gradients / rounded cards
 *  - Sharp corners everywhere (border-radius: 0)
 *  - One accent (theme.stats) reserved for stats, caret and active states
 *  - Restraint: decorative icons and pulse animations removed
 */

// theme-derived palette helpers for the interpolations below
const ink = ({ theme }) => theme.text;
const paper = ({ theme }) => theme.background;
const muted = ({ theme }) => theme.textTypeBox;
// subtle hairline that works on light and dark palettes alike
const hairline = "color-mix(in srgb, currentColor 16%, transparent)";

export const EditorialStyles = createGlobalStyle`
  body.editorial {
    font-family: ${({ theme }) => theme.fontFamily};
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    text-shadow: none;
    letter-spacing: 0;
  }

  /* ---------- header / wordmark ---------- */
  body.editorial .logo-title {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: ${ink};
    opacity: 1;
  }
  body.editorial .logo-hat {
    content: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAANCAYAAACgu+4kAAAB4ElEQVR4nI2SO2hTcRTGf+efm1STVktLfSR00AYfGMEOoogu0i4uilXQwQd2cXQoDuqguAnugpODoFWLsyBYUbEUFaylEG0l1BJiRG9brUnNvZ9DbVFvQL/pcB4/vgMf1NHxVEbTR0+rp2mN6s1/l/3dqB7oVZhKUBwepeZBOrcRgMb+65HdCGAit1dVAlwg7NdEErFEHKuJ85N5bs1M/XHjFouexrSqLsbzWoCZ8WyuipkRGmg+YFUuy+VMNuJgCXBl3SbGPvq0fhN9hVF2JZcRAE7wg5DiSJ701s0Md+xWXYBfqRF6jhv+O042Zyl+n+dzLVxwYFCzEFUrNMVhILN9CeL69h3R/FxZ12aKHPowZPdmSyYH6WSCNs8Rw3DOiIXGVH6cfufxZmWKc937BWDj5U9qTwmLOeINrQYwkNkhE2SSxnjjCg4/vUmAiC9vweSQgSo+Z3f24F3oPsilB3cpFWYBONHQJjljw9B91jd7dBoIMImg6iMThAsfyHPRHBzb1qWLD2/TnhImkAnT4prwLODrlxKTthp/qhIFPHlVUMvaBpxzdDQ5AnMUZo0gDJku+Nzp7cU5hxRy9fWjaLhOdXZp8GVBY6WSHr94r4nBkX/GOaK35bLObNnzX4c/Ae5Lydv9x27nAAAAAElFTkSuQmCC");
    left: -6px;
    top: -5px;
    width: 16px;
  }
  body.editorial .logo-accent {
    font-weight: 700;
  }
  body.editorial .logo-gant {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${muted};
    opacity: 1;
  }
  body.editorial .logo-icon {
    display: none;
  }
  body.editorial .header-banner {
    border-bottom: 1px solid ${ink};
  }
  body.editorial .header-banner-prompt,
  body.editorial .header-banner-link {
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  body.editorial .user-greeting {
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${muted};
  }

  /* ---------- config bar / nav ---------- */
  body.editorial .nav-group-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.18em;
    color: ${muted};
    opacity: 1;
  }
  body.editorial .nav-group-items {
    border-radius: 0;
    border: 1px solid ${ink};
    background: transparent;
  }
  body.editorial .nav-group-links .nav-group-items {
    border-color: transparent;
  }
  body.editorial .nav-item,
  body.editorial .nav-mode {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    opacity: 0.55;
  }
  body.editorial .nav-item:hover,
  body.editorial .nav-mode:hover {
    opacity: 1;
  }
  body.editorial .nav-item-active,
  body.editorial .nav-mode-active {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${ink};
    opacity: 1;
    text-decoration: underline;
    text-underline-offset: 5px;
    text-decoration-thickness: 1px;
  }

  /* ---------- typing surface ---------- */
  body.editorial .words {
    font-weight: 400;
    letter-spacing: -0.01em;
  }
  body.editorial .stats,
  body.editorial .keyboard-stats {
    font-variant-numeric: tabular-nums;
  }

  /* ---------- buttons / inputs ---------- */
  body.editorial .submit-score-btn {
    border-radius: 0;
    border: 1px solid ${ink};
    color: ${ink};
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 12px 22px;
    animation: none;
    box-shadow: none;
  }
  body.editorial .submit-score-btn:hover {
    background: ${ink};
    color: ${paper};
    transform: none;
    animation: none;
    box-shadow: none;
  }
  body.editorial .restart-button button {
    border-radius: 0;
  }
  body.editorial .restart-button button:hover {
    transform: none;
  }
  body.editorial .select {
    border-radius: 0;
    border: 1px solid ${ink};
    font-size: 12px;
    box-shadow: none;
  }
  body.editorial button {
    border-radius: 0;
  }

  /* ---------- overlays / cards ---------- */
  body.editorial .modal-content {
    border-radius: 0;
    border: 1px solid ${ink};
    box-shadow: none;
  }
  body.editorial .modal-title {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  body.editorial .rank-card,
  body.editorial .badge-item,
  body.editorial .namecard {
    border-radius: 0;
    box-shadow: none;
    border: 1px solid ${hairline};
  }
  body.editorial .profile-section-label,
  body.editorial .badge-category-title {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  body.editorial .profile-bracket {
    color: ${muted};
  }

  /* ---------- footer ---------- */
  /* no divider above the bottom nav: the footer stays visually quiet and
     keeps the app's default spacing */
  body.editorial .profile-btn {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
`;
