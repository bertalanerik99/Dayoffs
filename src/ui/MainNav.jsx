import styled from "styled-components";
import { NavLink } from "react-router";
import { IoHomeOutline, IoSettingsOutline } from "react-icons/io5";
import { VscAccount } from "react-icons/vsc";
import { GrGroup } from "react-icons/gr";
import { BsCalendar2Check } from "react-icons/bs";
import { FaTasks } from "react-icons/fa";
import { BiTask } from "react-icons/bi";
import { MdOutlineDashboard } from "react-icons/md";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const StyledNavLinkLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    /* gap: 1.2rem; */

    color: var(--color-grey-600);
    font-size: 1.4rem;

    padding: 1rem 1rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    height: 1.8rem;
    width: 1.8rem;
    margin-right: 0.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }
  font-weight: bold;
  text-decoration: none;
`;
function MainNav() {
  return (
    <nav>
      <NavList>
        <li>
          <StyledNavLinkLink to="/account">
            <span>
              <VscAccount />
            </span>

            <span>Account</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/dashboard">
            <span>
              <MdOutlineDashboard />
            </span>

            <span>Dashboard</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/homepage">
            <span>
              <IoHomeOutline />
            </span>
            <span>Homepage</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/tasks">
            <span>
              <FaTasks />
            </span>
            <span>Tasks</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/schedule">
            <span>
              <BsCalendar2Check />
            </span>
            <span>Schedule</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/settings">
            <span>
              <IoSettingsOutline />
            </span>
            <span>Settings</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/todo">
            <span>
              <BiTask />
            </span>
            <span>ToDo</span>
          </StyledNavLinkLink>
        </li>
        <li>
          <StyledNavLinkLink to="/users">
            <span>
              <GrGroup />
            </span>
            <span>Users</span>
          </StyledNavLinkLink>
        </li>
      </NavList>
    </nav>
  );
}

export default MainNav;
