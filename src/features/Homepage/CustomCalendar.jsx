import DayItem from "../Homepage/DayItem";
import Week from "../../ui/Week";
import CalendarTable from "./CalendarTable";
import { CalendarContext } from "../../pages/HomePage";
import { useContext } from "react";
import { days } from "../../utils/dateHelpers";
import DaysName from "./DaysName";
import Spinner from "../../ui/Spinner";
import { useReadSchedule } from "../Schedule/useReadSchedule";
function CustomCalendar() {
  const { newCalendar, ID, year, month, notes, setShowWeek } =
    useContext(CalendarContext);
  const { data: { data } = {}, isLoading } = useReadSchedule({
    ID,
    year,
    month,
  });
  if (isLoading) {
    return <Spinner />;
  }
  const ScheduleForDay = data[0]?.MonthlyPosition.days || [];
  if (ScheduleForDay.length === 0) () => setShowWeek(false);
  else () => setShowWeek(true);
  return (
    <CalendarTable>
      <thead>
        <tr>
          <DaysName />
        </tr>
      </thead>
      <tbody>
        {newCalendar.map((weekitem, weekindex) => (
          <Week key={weekindex}>
            {weekitem.map((dayitem, dayindex) => (
              <DayItem
                dayitem={dayitem}
                key={dayindex}
                info={dayitem?.isActualMonth && ScheduleForDay[dayitem.day]}
              >
                {dayitem.day}
              </DayItem>
            ))}
          </Week>
        ))}
      </tbody>
    </CalendarTable>
  );
}

export default CustomCalendar;
