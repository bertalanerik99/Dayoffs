import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getSchedule } from "../../services/apiSchedule";

export function useReadSchedule({ ID, year, month }) {
  const queryClient = useQueryClient();

  const { isLoading, data, error, refetch, remove } = useQuery({
    queryKey: ["Schedule", year, month],
    queryFn: () => getSchedule({ ID, year, month }),
  });
  if (month === 0) {
    queryClient.prefetchQuery({
      queryKey: ["Schedule", year - 1, 12],
      queryFn: () => getSchedule({ ID, year: year - 1, month: 12 }),
    });
  } else {
    queryClient.prefetchQuery({
      queryKey: ["Schedule", year, month - 1],
      queryFn: () => getSchedule({ ID, year: year, month: month + 1 }),
    });
  }

  if (month === 11) {
    queryClient.prefetchQuery({
      queryKey: ["Schedule", year + 1, 0],
      queryFn: () => getSchedule({ ID, year: year + 1, month: 0 }),
    });
  } else {
    queryClient.prefetchQuery({
      queryKey: ["Schedule", year, month + 1],
      queryFn: () => getSchedule({ ID, year: year, month: month + 1 }),
    });
  }
  return { isLoading, data, error, refetch, remove };
}
