import { PAGE_SIZE } from "../utils/constants";
import supabase from "./supabase";
export async function getNotes({ UID, startDate, endDate }) {
  const start = startDate.toISOString().split("T")[0];
  const end = endDate.toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("Notes")
    .select("*")
    .eq("user", UID)
    .gte("Date", start)
    .lt("Date", end);

  return { data, error };
}
export async function getNotesPag({ UID, startDate, endDate, page }) {
  const start = startDate.toISOString().split("T")[0];
  const end = endDate.toISOString().split("T")[0];
  let query = supabase
    .from("Notes")
    .select("*", { count: "exact" })
    .eq("user", UID)
    .gte("Date", start)
    .lt("Date", end)
    .order("Date", { ascending: true });
  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);
  }
  const { data, error, count } = await query;

  return { data, error, count };
}

export async function addNote({ UID, note, date }) {
  const { data, error } = await supabase
    .from("Notes")
    .insert([{ user: UID, Date: date, Message: note }]);

  if (error) {
    throw new Error("There was a problem during the process");
  }
  return { data, error };
}
export async function updateNote({ id, note }) {
  const { data, error } = await supabase
    .from("Notes")
    .update({ Message: note })
    .eq("id", id)
    .select();
  if (error) {
    throw new Error("There was a problem during the process");
  }
  return { data, error };
}
export async function deletenote(id) {
  const { error } = await supabase.from("Notes").delete().eq("id", id);
  if (error) {
    throw new Error("There was a problem during the process");
  }
  return { error };
}
