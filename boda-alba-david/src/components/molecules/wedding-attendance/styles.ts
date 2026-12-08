import styled from "styled-components";

import { Panel } from "../../atoms/panel";

export const AttendancePanel = styled(Panel)`
  margin-top: 5.25rem;
  background: rgba(250, 246, 238, 0.98);
  padding-top: clamp(1.5rem, 3.4vw, 2.4rem);
  padding-bottom: clamp(1.5rem, 3.4vw, 2.4rem);
  text-align: center;
  align-items: center;

  p {
    max-width: 26.25rem;
    margin: 0.9rem 0 1.2rem;
    font-size: 1.05rem;
    line-height: 1.6;
  }

  @media (max-width: 640px) {
    margin-top: auto;
    align-items: flex-start;
    text-align: left;
  }
`;
