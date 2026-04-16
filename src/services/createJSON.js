export function createJson({ year, month }) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  //console.log(daysInMonth);
  const result = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    if (dayOfWeek >= 1 && dayOfWeek < 6) {
      result.push(day);
    }
  }
  const json = { days: {} };
  for (let i = 1; i <= daysInMonth; i++) {
    if (result.includes(i)) {
      json.days[i] = {
        attendance: "O",
        dutyEvent: "",
        standbyEvent: "",
        extraEvent: "",
      };
    } else {
      json.days[i] = {
        attendance: "",
        dutyEvent: "",
        standbyEvent: "",
        extraEvent: "",
      };
    }
  }

  return json;
}
