import { createGlobalStyle } from "styled-components";

import satisfyFontUrl from "../../assets/fonts/Satisfy/Satisfy-Regular.ttf?url";

export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "Satisfy";
    src: url(${satisfyFontUrl}) format("truetype");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }

  :root {
    /* Paleta del diseño (tablero "Paleta") */
    --color-orange: #ffa500;
    --color-orange-border: #f59300;
    --color-orange-soft: #f5c98a;
    --color-blue: #2563a8;
    --color-blue-soft: #dce8f6;
    --color-brown: #3b2415;
    --color-brown-text: #5a3a28;
    --color-cream: #faf7ee;
    --color-panel: rgba(250, 246, 238, 0.95);
    --color-chip: #fbe3d4;
    --color-chip-text: #8a4a2d;
    --color-heart: #e63946;
    --color-white: #ffffff;
    --color-shadow: rgba(75, 44, 29, 0.18);
    --font-heading: "Fraunces", "Iowan Old Style", "Palatino Linotype", serif;
    --font-script: "Satisfy", cursive;

    font-family: "Source Sans 3", "Trebuchet MS", "Gill Sans", sans-serif;
    line-height: 1.5;
    font-weight: 400;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--color-cream);
  }

  * {
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    height: 100%;
    overflow: hidden;
    overscroll-behavior: none;
  }

  body {
    margin: 0;
    min-width: 320px;
    color: var(--color-brown);
  }

  button,
  input,
  textarea {
    font: inherit;
  }
`;
