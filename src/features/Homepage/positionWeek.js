import { useContext } from "react";
import { CalendarContext } from "../../pages/HomePage";

export function usePositionWeek({
  week,
  prevMonthSchedule: { data: prevMonthSchedule } = {},
  nextMonthSchedule: { data: nextMonthSchedule } = {},
}) {
  const { tasks, month, data: schedule } = useContext(CalendarContext);

  const prevMonth = prevMonthSchedule[0].MonthlyPosition.days;
  const nextMonth = nextMonthSchedule[0].MonthlyPosition.days;
  const thisMonth = schedule[0].MonthlyPosition.days;

  // const attendancePositions = week.map((item) => {
  //   const attendance = pos[item.index]?.attendance || "";
  //   const extraEvent = pos[item.index]?.extraEvent || "";
  //   const standbyEvent = pos[item.index]?.standbyEvent || "";
  //   return {
  //     index: item.index,
  //     actualDate: item.actualDate,
  //     attendance,
  //     extraEvent,
  //     standbyEvent,
  //   };
  // });

  const attendancePositions = week.map((item) => {
    let attendance;
    let extraEvent;
    let standbyEvent;
    if (item.prevMonth) {
      const attendance = prevMonth[item.day]?.attendance || "";
      const extraEvent = prevMonth[item.day]?.extraEvent || "";
      const standbyEvent = prevMonth[item.day]?.standbyEvent || "";
      return {
        index: item.index,
        actualDate: item.actualDate,
        attendance,
        extraEvent,
        standbyEvent,
      };
    }
    if (item.nextMonth) {
      const attendance = nextMonth[item.day]?.attendance || "";
      const extraEvent = nextMonth[item.day]?.extraEvent || "";
      const standbyEvent = nextMonth[item.day]?.standbyEvent || "";
      return {
        index: item.index,
        actualDate: item.actualDate,
        attendance,
        extraEvent,
        standbyEvent,
      };
    }
    attendance = thisMonth[item.day]?.attendance || "";
    extraEvent = thisMonth[item.day]?.extraEvent || "";
    standbyEvent = thisMonth[item.day]?.standbyEvent || "";
    return {
      index: item.index,
      actualDate: item.actualDate,
      attendance,
      extraEvent,
      standbyEvent,
    };
  });

  return { attendancePositions };
}
