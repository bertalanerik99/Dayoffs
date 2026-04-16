import { useContext } from "react";
import styled from "styled-components";
import { CalendarContext } from "../../pages/HomePage";
import Badge from "../../ui/Badge";
import { IoChatbubble } from "react-icons/io5";
import { IoAlertCircle } from "react-icons/io5";

import { DateConverter } from "../../utils/dateHelpers";

const StyledTd = styled.td`
  border-radius: 1.2rem;
  background-color: ${({ dayitem }) =>
    dayitem.isActualMonth ? "var(--color-grey-0)" : "var(--color-red-600)"};
  height: 7rem;
  width: 5rem;
  font-weight: 900;
  font-size: 1.3rem;
  padding-bottom: 0.2rem;
  border: 2px solid var(--color-grey-200);
  box-shadow: var(--shadow-md);
`;
const StyledDiv = styled.div`
  height: 100%;
  display: grid;
  grid-template-rows: 20% 40% 20% 20%;
`;
const StyledDaynumber = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;
const Note = styled.div`
  display: felx;
  width: 90%;
  margin: 0.4rem;
  visibility: ${({ dayitem }) => (dayitem.isActualMonth ? "" : "hidden")};
  text-align: right;
  align-items: center;
`;
const StyleSpan = styled.span`
  visibility: hidden;
`;

function DayItem({ children, dayitem, info }) {
  const { setShowModal, setModalData, notes, tasks } =
    useContext(CalendarContext);

  const hasMatchingNote = notes.some(
    (note) => note.Date === DateConverter(dayitem.actualDate)
  );
  const hasMatchingTask = tasks.some(
    (task) => task.DueDate === DateConverter(dayitem.actualDate)
  );

  function handleClick() {
    if (dayitem.isActualMonth && info !== undefined) {
      setShowModal(true);
      setModalData({ info, dayitem });
    }
  }
  return (
    <StyledTd dayitem={dayitem} onClick={handleClick}>
      <StyledDiv>
        <Note dayitem={dayitem}>
          <span>
            {hasMatchingTask ? (
              <IoAlertCircle color="var(--color-red-700)" />
            ) : (
              <StyleSpan>x</StyleSpan>
            )}
          </span>
          <span>
            {hasMatchingNote ? (
              <IoChatbubble color="var(--color-indigo-700)" />
            ) : (
              <StyleSpan>X</StyleSpan>
            )}
          </span>
        </Note>

        <StyledDaynumber>{children}</StyledDaynumber>
        <Badge color={info?.attendance}>
          {info?.attendance || <StyleSpan>X</StyleSpan>}
        </Badge>
        <Badge color={info?.standbyEvent || info?.extraEvent}>
          {info?.standbyEvent || info?.extraEvent || <StyleSpan>X</StyleSpan>}
        </Badge>
      </StyledDiv>
    </StyledTd>
  );
}

export default DayItem;
