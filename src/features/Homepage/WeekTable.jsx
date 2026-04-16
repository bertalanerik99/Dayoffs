import styled from "styled-components";
import Table from "../../ui/Table";
import WeekRow from "./WeekRow";
import { useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useUpdateWeekCalendar } from "./useUpdateWeekCalendar";
import { getMonth, getYear, setMonth } from "date-fns";
import { Calendar } from "primereact/calendar";
import { CalendarContext } from "../../pages/HomePage";
import { usePositionWeek } from "./usePositionWeek";
import { MaxAndMinDateforWeek } from "../../utils/dateHelpers";
import Spinner from "../../ui/Spinner";
import { useReadSchedule } from "../Schedule/useReadSchedule";

const Container = styled.div`
  display: grid;
  grid-template-rows: auto auto;
  padding: 0 1rem;
`;
const CalendarContainer = styled.div`
  padding: 1rem;
`;
function WeekTable() {
  const queryClient = useQueryClient();
  const { date, fetchingData, ID, year, month, task } =
    useContext(CalendarContext);
  const [occasion, setOccasion] = useState(date);
  const { newWeekCalendar: week } = useUpdateWeekCalendar(occasion);
  const { minDateWeek, maxDateWeek } = MaxAndMinDateforWeek(occasion);

  const prevMonth = setMonth(occasion, getMonth(occasion) - 1);
  const nextMonth = setMonth(occasion, getMonth(occasion) + 1);
  const prevMonthSchedule = queryClient.getQueryData([
    "Schedule",
    getYear(prevMonth),
    getMonth(prevMonth),
  ]);
  const nextMonthSchedule = queryClient.getQueryData([
    "Schedule",
    getYear(nextMonth),
    getMonth(nextMonth),
  ]);

  const { attendancePositions } = usePositionWeek({
    week,
    prevMonthSchedule,
    nextMonthSchedule,
  });

  return (
    <Container>
      <CalendarContainer>
        <Calendar
          value={occasion}
          onChange={(e) => setOccasion(e.value)}
          maxDate={maxDateWeek}
          minDate={minDateWeek}
          dateFormat="yy-mm-dd"
        />
      </CalendarContainer>
      <Table columns="15% 1fr 30% ">
        <Table.Header>
          <div>Date</div>
          <div>Task</div>
          <div>Position</div>
        </Table.Header>
        <Table.Body
          data={week}
          render={(week, i) => (
            <WeekRow
              data={week}
              key={week.index}
              attendancePositions={attendancePositions[i]}
            ></WeekRow>
          )}
        ></Table.Body>
      </Table>
    </Container>
  );
}

export default WeekTable;
