import styled from "styled-components";

export const CharacterSceneSection = styled.section`
  position: relative;
  width: 200px;
  height: 200px;
  overflow: hidden;

  canvas {
    display: block;
    width: 100% !important;
    height: 100% !important;
    cursor: default;
    touch-action: pan-y;
  }

  canvas:active { cursor: default; }
`;

export const CanvasFade = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 400ms ease;
`;
