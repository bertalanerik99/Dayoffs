import { getDate, getDay } from "date-fns";
import { useChangeSchedule } from "../features/Schedule/useChangeSchedule";

export function updateJson({
  attendance,
  extraevent,
  standbyevent,
  actualDate,
  data,
}) {
  console.log(data);
  console.log(attendance);
  console.log(extraevent);
  console.log(standbyevent);
  console.log(actualDate);

  const day = getDate(actualDate);
  // schedule.attendance = attendance.code;
  const newdata = { ...data[0].MonthlyPosition };

  newdata.days[day].attendance = attendance;
  if (extraevent !== "default") {
    newdata.days[day].extraEvent = extraevent;
  } else {
    newdata.days[day].extraEvent = "";
  }
  if (standbyevent !== "default") {
    newdata.days[day].standbyEvent = standbyevent;
  } else {
    newdata.days[day].standbyEvent = "";
  }
  // newdata.days[day].standbyEvent = standbyevent.code;
  return newdata;
  //return newdata;
  // const json = {
  //   days: {
  //     1: {
  //       attendance: "",
  //       dutyEvent: "",
  //       standbyEvent: "",
  //       extraEvent: "",
  //     },
  //     2: {
  //       attendance: "",
  //       dutyEvent: "",
  //       standbyEvent: "",
  //       extraEvent: "",
  //     },
  //     3: {
  //       attendance: "O",
  //       dutyEvent: "",
  //       standbyEvent: "",
  //       extraEvent: "",
  //     },
  //     4: {
  //       attendance: "O",
  //       dutyEvent: "",
  //       standbyEvent: "",
  //       extraEvent: "",
  //     },
  //     5: {
  //       attendance: "O",
  //       dutyEvent: "",
  //       standbyEvent: "",
  //       extraEvent: "",
  //     },
  //   },
  // };
  // json.days[day].attendance = newdata;
  // console.log(typeof year, year);
  // console.log(typeof month, month);
  // console.log(typeof newdata, newdata);
  // console.log(json);
}
