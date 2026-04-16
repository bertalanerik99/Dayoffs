import styled, { css } from "styled-components";

const colors = {
  O: css`
    background-color: #999999;
  `,
  HO: css`
    background-color: #0055ff;
  `,
  D1: css`
    background-color: #005f00;
  `,
  D2: css`
    background-color: #ff0000;
  `,
  D0: css`
    background-color: #fda9b4;
  `,
  PL: css`
    background-color: #5792ff;
  `,
  M: css`
    background-color: #03ff03;
  `,
  MD: css`
    background-color: #d4c2ff;
  `,
  T: css`
    background-color: #c2dbff;
  `,
  T4: css`
    background-color: #c7e0ff;
  `,
  SO: css`
    background-color: #ffff00;
  `,
  OO: css`
    background-color: #b7dcff;
  `,
  S: css`
    background-color: #ff60ff;
  `,
  I: css`
    background-color: #957a68;
  `,
  RC: css`
    background-color: #ea00ff;
  `,
};
const StyledSign = styled.div`
  max-height: 1.8rem;
  max-width: 2.4rem;
  min-width: 1.6rem;
  border-radius: 0.8rem;
  padding: 0.2rem;
  font-size: 1rem;
  margin: auto;
  text-align: center;
  ${(props) => colors[props.color]};
`;
StyledSign.defaultProps = {
  colors: "RC",
};
export default StyledSign;
