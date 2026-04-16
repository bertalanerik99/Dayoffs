import styled from "styled-components";
import HeaderMenu from "./HeaderMenu";

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 2.4rem;
  align-items: center;
  justify-content: flex-end;
`;
const StyledName = styled.p`
  justify-content: start;
  font-size: 1.6rem;
  font-weight: bold;
  font-family: Arial, Helvetica, sans-serif;
  color: var(--Text-color);
`;
function Header() {
  return (
    <StyledHeader>
      <StyledName>Attendance Tracker</StyledName>
      <HeaderMenu />
    </StyledHeader>
  );
}

export default Header;
