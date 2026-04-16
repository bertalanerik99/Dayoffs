import { useMutation, useQueries, useQuery } from "@tanstack/react-query";
import { getSchedule } from "../../services/apiSchedule";
import { data } from "autoprefixer";
import { Result } from "postcss";
import { useEffect } from "react";

export function useReadAllSchedule({ ID, year, month }) {
  // const currentYear = year;
  // const nextYear = year + 1;
  // let ids = [];
  // for (let index = month; index < month + 6 && index <= 11; index++) {
  //   ids.push(index);
  // }
  // let ids2 = [];
  // if (ids.length < 6) {
  //   for (let index = 0; index <= 5 - ids.length; index++) {
  //     ids2.push(index);
  //   }
  // }
  // const result = useQueries({
  //   queries: ids.map((id) => ({
  //     queryKey: ["ScheduleExsist", currentYear, id],
  //     queryFn: () => getSchedule({ ID, year, month: id }),
  //   })),
  // });

  // const result2 = useQueries({
  //   queries: ids2.map((id) => ({
  //     queryKey: ["ScheduleExsist", nextYear, id],
  //     queryFn: () => getSchedule({ ID, year, month: id }),
  //   })),
  // });
  // const isLoading =
  //   result.some((query) => query.isLoading) ||
  //   result2.some((query) => query.isLoading);
  const { data, isLoading } = useQuery({
    queryKey: ["ScheduleExsist", year, month],
    queryFn: () => getSchedule({ ID, year, month }),
  });
  return { data, isLoading };
}
