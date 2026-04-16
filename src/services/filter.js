export function filter({ priofilteredTask: data, filterValue }) {
  let Value;
  if (filterValue === "all") Value = data;
  if (filterValue === "new")
    Value = data.filter((task) => task.Status === "new");
  if (filterValue === "inprogress")
    Value = data.filter((task) => task.Status === "inprogress");
  if (filterValue === "done")
    Value = data.filter((task) => task.Status === "done");
  return Value;
}
export function priofilter({ data, prioValue }) {
  let Value;
  if (prioValue === "all") Value = data;
  if (prioValue === "low")
    Value = data.filter((task) => task.Priority === "low");
  if (prioValue === "medium")
    Value = data.filter((task) => task.Priority === "medium");
  if (prioValue === "heigh")
    Value = data.filter((task) => task.Priority === "heigh");
  return Value;
}
