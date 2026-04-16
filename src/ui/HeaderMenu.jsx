import { MdDarkMode } from "react-icons/md";

import styled from "styled-components";
import Logout from "../ui/Logout";
import DarkModeToggle from "./DarkModeToggle";
import User from "./User";
import UserAvatar from "./UserAvatar";
const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.7rem;
  justify-content: end;
  align-items: center;
`;
function HeaderMenu() {
  return (
    <StyledHeaderMenu>
      <li>
        <UserAvatar />
      </li>
      <li>
        <DarkModeToggle />
      </li>
      <li>
        <Logout />
      </li>
    </StyledHeaderMenu>
  );
}

export default HeaderMenu;
