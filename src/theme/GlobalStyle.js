import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  :root {
    color-scheme: light dark;
    --paper: #e6e6e6;
    --text: #262626;
    --text-muted: #4e4e4e;
    --card: #ffffff;
    --card-text: #2b2b2b;
    --line: #8d8d8d;
    --danger: #c62828;
    --field-border: transparent;
  }

  :root[data-theme="light"] { color-scheme: light; }

  /* Follows the system setting unless the visitor picked a theme with the toggle (data-theme).
     Charcoal bands and the hero photo stay as they are. */
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      color-scheme: dark;
      --paper: #1b1b1b;
      --text: #e6e6e6;
      --text-muted: #bdbdbd;
      --card: #262626;
      --card-text: #e6e6e6;
      --line: #6b6b6b;
      --danger: #ff8a80;
      --field-border: #4a4a4a;
    }
  }
  :root[data-theme="dark"] {
    color-scheme: dark;
    --paper: #1b1b1b;
    --text: #e6e6e6;
    --text-muted: #bdbdbd;
    --card: #262626;
    --card-text: #e6e6e6;
    --line: #6b6b6b;
    --danger: #ff8a80;
    --field-border: #4a4a4a;
  }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: ${({ theme }) => theme.font.sans};
    font-size: ${({ theme }) => theme.step.body};
    line-height: 1.6;
    color: ${({ theme }) => theme.color.ink};
    background: ${({ theme }) => theme.color.ink};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  /* Spacing is owned by layout primitives (Stack, Cluster, Section), never by the element itself. */
  h1, h2, h3, h4, p, ul, ol, figure { margin: 0; }
  ul, ol { padding: 0; list-style: none; }
  h1, h2, h3, h4 { text-wrap: balance; }
  p { text-wrap: pretty; }
  img, picture { display: block; max-width: 100%; }
  a { color: inherit; }
  button, input, textarea { font: inherit; color: inherit; }

  /* currentColor works on both the dark and the light sections. */
  :focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default GlobalStyle;
