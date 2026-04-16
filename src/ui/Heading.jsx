import styled, { css } from "styled-components";

const Heading = styled.h1`
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 2rem;
      font-weight: 900;
      width: 100%;
      text-align: center;
    `}
  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 1.6rem;
      font-weight: 600;
      width: 100%
      text-align: right;
      margin-bottom: 1rem;
    `}
  ${(props) =>
    props.as === "h3" &&
    css`
      font-size: 1.2rem;
      font-weight: 400;
      width: 100%
      text-align: left;
      margin-bottom: 1rem;
    `}
`;
export default Heading;
