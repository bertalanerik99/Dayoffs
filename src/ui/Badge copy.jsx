import { getDate, getMonth, getYear } from "date-fns";
import styled from "styled-components";
import StyledSign from "../ui/Sign";
const StyledBadge = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  align-items: center;
  justify-content: center;
  padding: 0.6rem;
`;
const HidenDiv = styled.div`
  visibility: hidden;
`;
function Badge({ dayInfo, schedule, isActualMonth, day }) {
  return (
    <StyledBadge>
      {isActualMonth === true && schedule?.attendance ? (
        <StyledSign color={schedule?.attendance}>
          {schedule?.attendance}
        </StyledSign>
      ) : (
        <HidenDiv>x</HidenDiv>
      )}
      {isActualMonth === true && schedule?.extraEvent ? (
        <StyledSign color={schedule?.extraEvent}>
          {schedule?.extraEvent}
        </StyledSign>
      ) : (
        <HidenDiv>x</HidenDiv>
      )}
    </StyledBadge>
  );
}

export default Badge;
