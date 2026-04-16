import { useQuery } from "@tanstack/react-query";
import { getArchivedTodoList } from "../../services/apiTasks";

export function useGetArchivedTodoList({ ID }) {
  const {
    error,
    data: { data: archivedtodo } = {},
    isLoading,
  } = useQuery({
    queryKey: ["archivedtodolist"],
    queryFn: () => getArchivedTodoList(ID),
  });
  if (error) {
    console.log(error.message);
    throw new Error(error.message);
  }
  return { isLoading, archivedtodo };
}
