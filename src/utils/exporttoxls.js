import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Months } from "./dateHelpers";
import DaysName from "../features/Homepage/DaysName";
import { getDay, getISODay } from "date-fns";
import { days as dayNames } from "./dateHelpers";
export function exporttoxls({ user, year, month, data }) {
  const allRows = [];

  // If you have multiple entries in the array, iterate each one
  data.forEach((entry, index) => {
    const days = entry.MonthlyPosition.days;

    Object.entries(days).forEach(([day, values]) => {
      allRows.push({
        Day: day,
        DayName: dayNames[getISODay(new Date(year, month, day)) - 1],
        Duty_Event: values.dutyEvent,
        Attendance: values.attendance,
        Extra_Event: values.extraEvent,
        Standby_Event: values.standbyEvent,
      });
    });
  });

  // Convert to worksheet and workbook
  const worksheet = XLSX.utils.json_to_sheet(allRows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Monthly Data");

  // Generate Excel buffer
  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  // Save file
  const blob = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const name = user.user_metadata.fullName.toLowerCase().replace(/ /g, "_");

  saveAs(blob, `${name}-${year}-${Months[month]}-Schedule.xlsx`);
}
