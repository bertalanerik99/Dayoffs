import { exporttoxls } from "../utils/exporttoxls";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useUser } from "../features/authentication/useUser";
import { useReadSchedule } from "../features/Schedule/useReadSchedule";
import Spinner from "../ui/Spinner";

import Table from "../ui/Table";
import WeekRow from "../features/Homepage/WeekRow";
function Settings() {
  // const { user } = useUser();
  // const { data: { data } = {}, isLoading } = useReadSchedule({
  //   ID: user.id,
  //   year: 2025,
  //   month: 3,
  // });
  // console.log(data);
  // if (isLoading) return <Spinner></Spinner>;
  // function handleExport() {
  //   const allRows = [];
  //   // If you have multiple entries in the array, iterate each one
  //   data.forEach((entry, index) => {
  //     const days = entry.MonthlyPosition.days;
  //     Object.entries(days).forEach(([day, values]) => {
  //       allRows.push({
  //         Day: day,
  //         Duty: values.dutyEvent,
  //         Attendance: values.attendance,
  //         Extra: values.extraEvent,
  //         Standby: values.standbyEvent,
  //       });
  //     });
  //   });
  //   // Convert to worksheet and workbook
  //   const worksheet = XLSX.utils.json_to_sheet(allRows);
  //   const workbook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(workbook, worksheet, "Monthly Data");
  //   // Generate Excel buffer
  //   const excelBuffer = XLSX.write(workbook, {
  //     bookType: "xlsx",
  //     type: "array",
  //   });
  //   // Save file
  //   const blob = new Blob([excelBuffer], {
  //     type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  //   });
  //   saveAs(blob, `Erik-2025-April-Schedule.xlsx`);
  // }
  // return <button onClick={handleExport}>xxx</button>;
  // const date = new Date();
  // //const week = updateWeekCalendar(date);
  // console.clear();
  // console.log(week);
  // return (
  //   <Table columns="1fr 1fr 1fr 1fr">
  //     <Table.Header>
  //       <div>Date</div>
  //       <div>Task</div>
  //       <div></div>
  //       <div></div>
  //     </Table.Header>
  //     <Table.Body
  //       data={week}
  //       render={(week) => <WeekRow data={week} key={week.index}></WeekRow>}
  //     ></Table.Body>
  //   </Table>
  // );
}

export default Settings;
