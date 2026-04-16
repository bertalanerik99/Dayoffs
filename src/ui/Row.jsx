import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;
  ${(props) =>
    props.type === "vertical" &&
    css`
    
      flex-direction: column
      width: 100vh;
    `}
  ${(props) =>
    props.type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
      //width: 100vh;
    `}
  ${(props) =>
    props.type === "horizontal-v2" &&
    css`
      justify-content: space-around;
      align-items: center;
      //width: 100vh;
    `}
`;
Row.defaultProps = {
  type: "vertical",
};
export default Row;
