import { useQuery } from "@tanstack/react-query";
import { getArchivedTasks } from "../../services/apiTasks";
import { useSearchParams } from "react-router";

export function useGetArchivedTaskList() {
  //const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const { data: { data: data } = {}, isLoading } = useQuery({
    queryKey: ["ArchivedTasks"],
    queryFn: () => getArchivedTasks(),
  });
  return { data, isLoading };
}
