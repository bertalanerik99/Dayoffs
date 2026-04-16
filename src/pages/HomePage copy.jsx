import { Calendar } from "primereact/calendar";
import { createContext, useState } from "react";
import { updateCalendar } from "../features/Homepage/useUpdateCalendar";
import { useUser } from "../features/authentication/useUser";
import { useReadSchedule } from "../features/Schedule/useReadSchedule";
import { Months } from "../utils/dateHelpers";

import Week from "../ui/Week";
import Day from "../ui/Day";
import styled from "styled-components";
import Label from "../ui/Label";
import DaysName from "../ui/DaysName";
import Badge from "../ui/Badge";
import Spinner from "../ui/Spinner";
import DayNumber from "../ui/DayNumber";

const StyledTable = styled.table`
  border-spacing: 0.6rem;
  table-layout: fixed;
  // width: 100%;
`;

//korábbi változat, ha átnevezzük akkor működik
function HomePage() {
  const [date, setDate] = useState(new Date());
  const {
    newCalendar,
    year,
    month,
    numOfDaysInWeek,
    numOfWeeksInMonth,
    maxDate,
    minDate,
  } = updateCalendar(date);
  const { user, isLoading: isLoading2 } = useUser();
  const { data, isLoading } = useReadSchedule({
    ID: user.id,
    year,
    month,
  });

  if (isLoading || isLoading2) {
    return <Spinner />;
  }
  return (
    <>
      <Label>{`${year} - ${Months[month]}`}</Label>
      <div>
        <Calendar
          minDate={minDate}
          maxDate={maxDate}
          value={date}
          onChange={(e) => setDate(e.value)}
          view="month"
          dateFormat="MM yy"
          className="h-2rem"
        />
      </div>
      <div>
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
                      isActualMonth={
                        newCalendar.at(i - 1).at(j - 1).isActualMonth
                      }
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
      </div>
    </>
  );
}

export default HomePage;
