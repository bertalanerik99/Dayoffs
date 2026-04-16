import { useQuery } from "@tanstack/react-query";
import { getTodoList } from "../../services/apiTasks";

export function useGetTodoList({ ID }) {
  const {
    error,
    data: { data: todo } = {},
    isLoading,
  } = useQuery({
    queryKey: ["todolist"],
    queryFn: () => getTodoList(ID),
  });
  if (error) {
    console.log(error.message);
    throw new Error(error.message);
  }
  return { isLoading, todo };
}
export default useGetTodoList;
