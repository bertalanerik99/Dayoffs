import styled from "styled-components";
import { useState } from "react";

import DaysName from "../ui/DaysName";
import Week from "../ui/Week";
import Day from "../ui/Day";
import Spinner from "../ui/Spinner";
import Badge from "../ui/Badge";
import DayNumber from "../ui/DayNumber";

import { updateCalendar } from "../utils/updateCalendar";
import { useUser } from "../features/authentication/useUser";
import { useReadSchedule } from "../features/Schedule/useReadSchedule";
const StyledTable = styled.table`
  border-spacing: 0.6rem;
  table-layout: fixed;
  // width: 100%;
`;

function BigCalendar() {
  const {
    newCalendar,
    year,
    month,
    numOfDaysInWeek,
    numOfWeeksInMonth,
    maxDate,
    minDate,
  } = updateCalendar(date);
  const [date, setDate] = useState(new Date());
  const { user, isLoading: isLoading2 } = useUser();
  const { data, isLoading } = useReadSchedule({
    ID: user.id,
    year,
    month,
  });

  return (
    <StyledTable>
      <DaysName />
      <tbody>
        {numOfWeeksInMonth.map((i) => (
          <Week key={i}>
            {numOfDaysInWeek.map((j) => (
              <Day
                key={j}
                dayInfo={newCalendar.at(i - 1).at(j - 1)}
                schedule={
                  data.data[0]?.MonthlyPosition.days[
                    newCalendar.at(i - 1).at(j - 1).day
                  ]
                }
              >
                <DayNumber>{newCalendar.at(i - 1).at(j - 1).day}</DayNumber>
                <Badge
                  dayInfo={newCalendar.at(i - 1).at(j - 1).actualDate}
                  isActualMonth={newCalendar.at(i - 1).at(j - 1).isActualMonth}
                  schedule={
                    data.data[0]?.MonthlyPosition.days[
                      newCalendar.at(i - 1).at(j - 1).day
                    ]
                  }
                  day={newCalendar.at(i - 1).at(j - 1).day}
                />
              </Day>
            ))}
          </Week>
        ))}
      </tbody>
    </StyledTable>
  );
}

export default BigCalendar;
