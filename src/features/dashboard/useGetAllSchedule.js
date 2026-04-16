import { useQuery } from "@tanstack/react-query";
import { getAllSchedule } from "../../services/apiSchedule";

export function useGetAllSchedule({ year, month }) {
  console.log(year, month);
  const { data: { data } = {}, isLoading } = useQuery({
    queryFn: () => getAllSchedule({ year, month }),
    queryKey: ["statschedule"],
  });
  return { isLoading, data };
}
