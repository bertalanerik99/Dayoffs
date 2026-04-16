import styled from "styled-components";
import { colors } from "../utils/colorHelpers";
const StyledDiv = styled.div`
  text-align: center;
  display: flex;
  justify-content: center; /* horizontal center */
  align-items: center;
  margin: 0.2rem;
`;
const StyledP = styled.p`
  background-color: ${(props) => colors[props.color]};
  font-size: 0.9rem;
  padding: 0.1rem 0.3rem;
  border-radius: 0.6rem;
  margin: 0.1rem;
  border: ${(props) => (props.color ? "1px solid var(--color-grey-200)" : "")};
  box-shadow: ${(props) => (props.color ? "var(--shadow-sm)" : "")};
`;
function Badge({ children, color }) {
  return (
    <StyledDiv>
      <StyledP color={color}>{children}</StyledP>
    </StyledDiv>
  );
}

export default Badge;
