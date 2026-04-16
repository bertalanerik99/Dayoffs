import { PAGE_SIZE } from "../utils/constants";
import supabase from "./supabase";

export async function createTask({
  taskname,
  responsible,
  duedate,
  description,
  prio,
}) {
  const { error } = await supabase.from("Tasks").insert([
    {
      TaskName: taskname,
      Responsible: responsible,
      Description: description,
      DueDate: duedate,
      Status: "new",
      Priority: prio,
    },
  ]);
  if (error) {
    throw new Error("There was a problem during the process");
  }
  return { error };
}

export async function getTasks({ filter, filter2, sortBy, page }) {
  let query = supabase
    .from("Tasks")
    .select("*, Eligibility (Name)", { count: "exact" })
    .neq("Status", "archived");

  //FILTER
  if (filter) query = query.eq(filter.field, filter.value); // itt van a hiba, ez miattműködik csak az egyik
  if (filter2) query = query.eq(filter2.field, filter2.value);

  // SORT
  if (sortBy)
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }
  const { data, error, count } = await query;
  if (error) {
    throw new Error("There was a problem downloading the datas");
  }
  return { data, error, count };
}
export async function getArchivedTasks() {
  const { data, error } = await supabase
    .from("Tasks")
    .select("*, Eligibility (Name)")
    .eq("Status", "archived");

  if (error) {
    throw new Error("There was a problem downloading the datas");
  }
  return { data, error };
}
export async function deleteTask(id) {
  const { data, error } = await supabase.from("Tasks").delete().eq("id", id);
  if (error) {
    throw new Error("There was a problem deleting the task");
  }
  return { data, error };
}
export async function markasdone(id) {
  const { data, error } = await supabase
    .from("Tasks")
    .update({ Status: "done", Completed_at: new Date() })
    .eq("id", id)
    .select();
  return { data, error };
}
export async function markasinprogress(id) {
  const { data, error } = await supabase
    .from("Tasks")
    .update({ Status: "inprogress" })
    .eq("id", id)
    .select();
  return { data, error };
}
export async function markasarchived(id) {
  const { data, error } = await supabase
    .from("Tasks")
    .update({ Status: "archived" })
    .eq("id", id)
    .select();
  return { data, error };
}
export async function getTodoList(ID) {
  const { data, error } = await supabase
    .from("Tasks")
    .select("*")
    .eq("Responsible", ID)
    .neq("Status", "archived");
  return { data, error };
}
export async function getArchivedTodoList(ID) {
  const { data, error } = await supabase
    .from("Tasks")
    .select("*")
    .eq("Responsible", ID)
    .eq("Status", "archived");
  return { data, error };
}
export async function reopen(id) {
  const { data, error } = await supabase
    .from("Tasks")
    .update({ Status: "new" })
    .eq("id", id)
    .select();
  return { data, error };
}
