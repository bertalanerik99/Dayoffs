import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markasinprogress } from "../../services/apiTasks";
import toast from "react-hot-toast";

export function useInProgress() {
  const queryClient = useQueryClient();
  const { mutate: inprogress, isLoading: isLoading1 } = useMutation({
    mutationFn: markasinprogress,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todolist"],
      });
      toast.success("Task status sucessfully set to in Progress");
    },
    onError: (err) => toast.error(err.message),
  });
  return { inprogress, isLoading1 };
}
