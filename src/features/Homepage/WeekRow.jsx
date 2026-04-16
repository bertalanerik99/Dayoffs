import Table from "../../ui/Table";
import { getDate, getMonth } from "date-fns";
import { useContext } from "react";
import { CalendarContext } from "../../pages/HomePage";
import {
  findNameByCode1,
  findNameByCode2,
  findNameByCode3,
} from "../../utils/positionHelpers";
import { DateConverter, Months } from "../../utils/dateHelpers";
import Badge from "../../ui/Badge";
import styled from "styled-components";
const StyledDiv = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;
function WeekRow({ data: { actualDate } = {}, attendancePositions }) {
  const { tasks } = useContext(CalendarContext);
  const hasMatchingTask = tasks.some(
    (task) => task.DueDate === DateConverter(actualDate)
  );

  return (
    <>
      <Table.Row>
        <div>
          <b>
            {Months[getMonth(actualDate)] + " " + getDate(actualDate) + "."}
          </b>
        </div>
        <div>
          {hasMatchingTask ? (
            tasks.map(
              (task) =>
                DateConverter(actualDate) === task.DueDate && (
                  <span key={task.id}>{task.TaskName}</span>
                )
            )
          ) : (
            <span>No task for this day</span>
          )}
        </div>
        <StyledDiv>
          <Badge color={attendancePositions?.attendance}>
            <b>{findNameByCode1(attendancePositions.attendance)}</b>
          </Badge>
          <Badge color={attendancePositions?.standbyEvent}>
            <b>{findNameByCode3(attendancePositions.standbyEvent)}</b>
          </Badge>
          <Badge color={attendancePositions?.extraEvent}>
            <b>{findNameByCode2(attendancePositions.extraEvent)}</b>
          </Badge>
        </StyledDiv>
        <div></div>
      </Table.Row>
      <hr></hr>
    </>
  );
}

export default WeekRow;
