export const positions1 = [
  { name: "Office day", code: "O" },
  { name: "Home Office", code: "HO" },
  { name: "Day off (employer)", code: "D1" },
  { name: "Day off (employee)", code: "D2" },
  { name: "Day off (prev. year)", code: "D0" },
  { name: "Paid leave", code: "PL" },
];
export const findNameByCode1 = (code) => {
  const position = positions1.find((item) => item.code === code);
  return position ? position.name : "";
};

export const positions2 = [
  { name: "Mission", code: "M" },
  { name: "Mission (domestic)", code: "MD" },
  { name: "Training", code: "T" },
  { name: "Half day training", code: "T4" },
  { name: "Spread-over", code: "SO" },
  { name: "Out of office", code: "OO" },
];
export const findNameByCode2 = (code) => {
  const position = positions2.find((item) => item.code === code);
  return position ? position.name : "";
};
export const positions3 = [
  { name: "Standby", code: "S" },
  { name: "Installation", code: "I" },
  { name: "RC-update", code: "RC" },
];
export const findNameByCode3 = (code) => {
  const position = positions3.find((item) => item.code === code);
  return position ? position.name : "";
};
