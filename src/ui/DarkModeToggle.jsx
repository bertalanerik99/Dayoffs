import { MdDarkMode } from "react-icons/md";
import ButtonIcon from "./ButtonIcon";
import styled from "styled-components";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useDarkMode } from "../context/DarkModeContext";

const Text = styled.span`
  font-weight: bold;
  margin-right: 0.4rem;
  height: 1.8rem;
  font-size: 1.4rem;
`;

function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <ButtonIcon onClick={toggleDarkMode}>
      {isDarkMode ? <HiOutlineSun /> : <HiOutlineMoon />}
    </ButtonIcon>
  );
}

export default DarkModeToggle;
