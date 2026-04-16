import {
  endOfISOWeek,
  getDate,
  getISOWeek,
  getMonth,
  getWeek,
  getYear,
  isSameMonth,
  startOfISOWeek,
} from "date-fns";

//import { getDate, getday } from "date-fns";
export function useUpdateWeekCalendar(date) {
  const year = getYear(date);
  const month = getMonth(date);
  const startOfWeek = startOfISOWeek(date);
  let newWeekCalendar = [];
  for (let index = 0; index < 7; index++) {
    let dayInfo = {};
    let actDate = new Date(
      getYear(startOfWeek),
      getMonth(startOfWeek),
      getDate(startOfWeek) + index
    );
    dayInfo.index = index + 1;
    dayInfo.day = getDate(actDate);
    dayInfo.actualDate = actDate;

    dayInfo.prevMonth =
      !isSameMonth(actDate, date) && actDate < date ? true : false;
    dayInfo.nextMonth =
      !isSameMonth(actDate, date) && actDate > date ? true : false;
    newWeekCalendar.push(dayInfo);
  }
  return { newWeekCalendar };
}
