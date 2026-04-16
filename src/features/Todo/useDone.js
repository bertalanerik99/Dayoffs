import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { markasdone as markasdoneApi } from "../../services/apiTasks";
export function useDone() {
  const queryClient = useQueryClient();
  const { mutate: done, isLoading } = useMutation({
    mutationFn: markasdoneApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todolist"],
      });
      toast.success("The task is done");
    },
    onError: (err) => toast.error(err.message),
  });
  return { done, isLoading };
}
