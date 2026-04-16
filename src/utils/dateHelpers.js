import {
  getDate,
  getDay,
  getDaysInMonth,
  getMonth,
  getYear,
  isThisYear,
} from "date-fns";

// databaseCode = RyfwmTwD5iQot96v;
export const Months = {
  0: "January",
  1: "February",
  2: "March",
  3: "April",
  4: "May",
  5: "June",
  6: "July",
  7: "August",
  8: "Sptember",
  9: "October",
  10: "November",
  11: "December",
};
export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thuresday",
  "Friday",
  "Saturday",
  "Sunday",
];
export function Year({ year, month }) {
  const result = isThisYear(new Date(year, month, 1));
  if (result) {
    return year;
  } else {
    return year + 1;
  }
}
export function getYearForMonth({ thisYear, thisMonth }) {
  const years = [];
  for (let index = thisMonth; index < thisMonth + 6; index++) {
    if (index / 12 < 1) {
      years.push(thisYear);
    } else {
      years.push(thisYear + 1);
    }
  }
  return years;
}
export function getMonths({ thisMonth }) {
  const months = [];
  for (let i = thisMonth; i < thisMonth + 6; i++) {
    if (i <= 11) {
      months.push(i);
    } else {
      months.push(i % 12);
    }
  }
  return months;
}
export function getTodaysDate() {
  const today = new Date();
  const year = getYear(today);
  const month = getMonth(today);
  const day = getDate(today);
  const todaysdate = `${year}. ${Months[month]} ${day}.`;
  return todaysdate;
}
export function DateFormater(date) {
  const year = getYear(date);
  const month = getMonth(date);
  const day = getDate(date);
  const formatedDate = `${year}. ${Months[month]} ${day}.`;
  return formatedDate;
}
export function DateConverter(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, "0");

  const formatted = `${year}-${month}-${day}`;
  return formatted;
}
export function MaxAndMinDateforWeek(occasion) {
  const year = getYear(occasion);
  const month = getMonth(occasion);
  const endOfNextMonth = getDaysInMonth(occasion);
  const minDateWeek = new Date(year, month, 1);
  const maxDateWeek = new Date(year, month, endOfNextMonth);
  return { minDateWeek, maxDateWeek };
}
