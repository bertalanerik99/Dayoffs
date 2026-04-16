import { getDate, getDay } from "date-fns";

export function useUpdateCalendar(date) {
  const numOfWeeksInMonth = Array.from({ length: 6 }, (_, i) => i + 1);
  const numOfDaysInWeek = Array.from({ length: 7 }, (_, i) => i + 1);
  const year = date.getFullYear(); //mai dátumból az év meghatrozása
  const month = date.getMonth(); //mai dátumból a hónap meghatározása
  const maxDate = new Date(year, 11, 31);
  const minDate = new Date(year, 0, 1);
  const daysInMonth = getDate(new Date(year, month + 1, 0)); // hány nap van egy hónapban
  const startingDayofTheMonth = getDay(new Date(year, month, 1));
  const startingDay =
    startingDayofTheMonth === 0 ? 6 : startingDayofTheMonth - 1; //?? // Adjust startingDay to start from Monday (0: Monday, 1: Tuesday, ..., 6: Sunday)

  const daysInPrevMonth = new Date(year, month, 0).getDate(); // Get the number of days in the previous month

  let dayCount = 1;
  let idx = 0;
  let newCalendar = [];

  // Loop through weeks
  for (let i = 0; i < 6; i++) {
    let week = [];

    // Loop through days in week
    for (let j = 0; j < 7; j++) {
      let dayInfo = {};
      if (i === 0 && j < startingDay) {
        // Fill in the days from the previous month
        dayInfo.day = daysInPrevMonth - startingDay + j + 1;
        dayInfo.index = idx++;
        dayInfo.isActualMonth = false; // Not in the current month
        //dayInfo.actualDate = new Date(year, month - 1, dayInfo.day + 1); //ez miatt van elcsúszva eggyel
        dayInfo.actualDate = new Date(year, month - 1, dayInfo.day); //ez miatt van elcsúszva eggyel
      } else if (dayCount <= daysInMonth) {
        // Fill in the days of the month
        dayInfo.day = dayCount;
        dayInfo.index = idx++;
        dayInfo.isActualMonth = true; // In the current month
        dayCount++;
        //dayInfo.actualDate = new Date(year, month, dayInfo.day + 1);
        dayInfo.actualDate = new Date(year, month, dayInfo.day);
      } else {
        // Fill in the days from the next month
        dayInfo.day = dayCount - daysInMonth;
        dayInfo.index = idx++;
        dayInfo.isActualMonth = false; // Not in the current month
        dayCount++;
        // dayInfo.actualDate = new Date(year, month + 1, dayInfo.day + 1);
        dayInfo.actualDate = new Date(year, month + 1, dayInfo.day);
      }
      // Create Date object with year, month, and day
      week.push(dayInfo);
    }

    // Push the week to the calendar
    newCalendar.push(week);
  }

  return {
    newCalendar,
    year,
    month,
    numOfWeeksInMonth,
    numOfDaysInWeek,
    maxDate,
    minDate,
  };
}
