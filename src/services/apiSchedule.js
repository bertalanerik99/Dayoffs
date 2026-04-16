import { createClient } from "@supabase/supabase-js";
import supabase from "./supabase";

export async function createMonthlySchedule({ year, month, newdata, ID }) {
  const today = new Date();

  const { data, error } = await supabase.from("Schedule").insert([
    {
      UID: ID,
      Date: today,
      Year: year,
      Month: month,
      MonthlyPosition: newdata,
    },
  ]);
  if (error) {
    throw new Error("There was a problem creating a new monthly schedule");
  }
  return { error };
}
export async function getSchedule({ ID, year, month }) {
  const { data, error } = await supabase
    .from("Schedule")
    .select("MonthlyPosition")
    .eq("UID", ID)
    .eq("Year", year)
    .eq("Month", month);

  // .ep("Year", year);
  // .eq("Month", month);
  if (error) {
    console.log(error);
    throw new Error(
      "There was a problem during getting the data from the database"
    );
  }

  return { data };
}
export async function updateSchedule({ year, month, newdata, ID }) {
  // { year, month, newdata, ID }
  const { data, error } = await supabase
    .from("Schedule")
    // .select("MonthlyPosition")
    .update({ MonthlyPosition: newdata })
    .eq("UID", ID)
    .eq("Year", year)
    .eq("Month", month);

  if (error) {
    // console.log(error);

    throw new Error("There was a problem updating the data");
  }
  //throw new Error("ssss");

  return { data, error };
}
export async function getAllSchedule({ year, month }) {
  console.log(year, month);
  const { data, error } = await supabase
    .from("Schedule")
    .select("MonthlyPosition")
    .eq("Year", year)
    .eq("Month", month);

  // .ep("Year", year);
  // .eq("Month", month);
  if (error) {
    console.log(error);
    throw new Error(
      "There was a problem during getting the data from the database"
    );
  }

  return { data };
}
