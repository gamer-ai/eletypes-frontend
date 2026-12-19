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
  body.editorial .logo-hat--hat {
    content: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA0AAAAKCAYAAABv7tTEAAABRklEQVR4nHWROy/DYRTGf+/bFnGpQdzSBJPwH4TYiBjMEgMx2AwWsVnYfQ+JT2AwWCwiBipBaKJB/q1LXUJR2tK+j0GIuvymc3LO8+TkOfCDl/EpZcYmNVvdoJ+zT8z3xvcGBVCkgCQiHe0UHVQtL5bs2c/ixOtX9O4JcKQyeZwNkDyKY0KWZPeQ/hShECECzCTjNFWXY5yQsVzFjqnvbMP3BvRLtJ9+YDi1ZSZrIuylcxgBOJwcyFKk8OUfLOQuhYJsH2ahtwXnhMNwn8+hV0fPwSpORdoqGshnU5rvHcH4t/fKFnIsDY2SSJwyUtlM1+4qrWH3cYr5yMBJmIAl8ajS9KJruwp7jbSGLdYYnETm7oxwXYSL9CvZYAU3/jPB76Jar5HL8zesKUOI6/M3ViamWYhtlpiXMNfRp/UdXxvR5L+PBXgHGzOQGHfSEIUAAAAASUVORK5CYII=");
    left: -5px;
    top: -5px;
    width: 13px;
  }
  body.editorial .logo-hat--snowflake {
    content: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAALCAYAAABGbhwYAAABAUlEQVR4nGNgwAJu+0T8xyaOAfg5jP+nMOj//+foD9fAxMDAwCAv7oNiAh+/GMOkn8cZGL/9wm6SpLDn/8aJJ//////zf1zrM+zWB9Q//f/33/f/y888+v/v/4//8158xK7QPOP4f5u4pf+ff/j0f8Lx3/8ldOv+77n28v+k3jn/GRgYGBgZGBgYxAVd/zP8/87w4v1BhqIlrxi4GdkYTu96wrBtoQ4DMyMzIwMDAwPT8ce//2sHTWF4+eEI48p3fxkYL61n2L72KoNSuBRcEQqIPPn5PwMDA0PT1v//XaOu/peX8Pj/699nwuFZsO/Zf4fyJ//zdz3FVPzzx1+cJgAA4CdzC7O/ikUAAAAASUVORK5CYII=");
    left: -3px;
    top: -5px;
    width: 10px;
  }
  body.editorial .logo-hat--bell {
    content: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABF0lEQVR4nHWPzyvDAQDFP9+vLWNtlszWRrM2B7ksJDm4cnFwEIedHLhQjk4OLkpLkcNSzv4BFykXRTn4UVJatKWVcmDl277b+D4HUWbe8fU+7/WgTrWRhOo9ABMgthGVZyosZ3pQ1YrJnNuvG7+vIUBkJaZkm0vL7g7tEdAErXpL9Wjb6PwNPHeH9HE3KtkHOp5Hs0ZQVldQ3nREAMZ3UA8zcmRjWBVUfuI0e8XOfoCjhRaSCeEC6AsH5DTZmKUyjl3CLtxjvxpshrxEt4rGOWDqJK7bfJaaZ4Cqx8QqXPPyaBHvF9FC8WeR3UxGY36U8Lmli2Hl1tu11kvjxwDvuXEdTqLFlKmzdPP/wfzqV8vlkqEh39/GT6LJdISkuW2JAAAAAElFTkSuQmCC");
    left: -3px;
    top: -5px;
    width: 10px;
  }
  body.editorial .logo-hat--sleigh {
    content: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAKCAYAAACALL/6AAABL0lEQVR4nIWRPUgCAQCF3/101+Hh6Z2Z3nmih9Kig05BtERBIDRE0A8E7S1CS0O0thc4tFZQTq1C0dLSENTR0h9tQYNS0CCI99oyCfHtH+/xPeBPvL0Cs7suMSzt0gxnvQyXFZdiOcfKlT0YOjNGeW/ZRDHHjGkSpTxRcLgQx2BoRzDYgE5UinwTLZahsXuicFIaIwBMqOO/sAgAnRENzlyAx+smNgQZ29Bxum5h34mC84s0A6W/wYtkWQ9ZvDFs8jzCZ91lQXa4Bp3HUpJPltOb166rBICXFYGtTYmHQpq3YZsXUpz82uIBUlwVUjRkl8GR1gODmsROy2e36bOmRvm6JHIaYPBxx2rMZlrL82FK+S+Clwl+v/sMqyq7TZ+xUHL4LwCQ0NJkw+RntV/vD/JpgWnLbLTHAAAAAElFTkSuQmCC");
    left: -4px;
    top: -5px;
    width: 12px;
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
