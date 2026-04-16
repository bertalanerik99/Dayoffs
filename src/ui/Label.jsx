import styled from "styled-components";

const StyledLabel = styled.h1`
  display: flex;
  justify-content: center;
  align-items: center;
`;
function Label({ children }) {
  return <StyledLabel>{children}</StyledLabel>;
}

export default Label;
