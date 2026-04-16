import { Children } from "react";
import styled from "styled-components";

const StyledDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem;
`;
function DayNumber({ children }) {
  return <StyledDiv>{children}</StyledDiv>;
}

export default DayNumber;
