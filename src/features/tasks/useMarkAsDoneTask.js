import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markasdone as markasdoneAPI } from "../../services/apiTasks";
import toast from "react-hot-toast";
export function useMarkAsDoneTask() {
  const queryClient = useQueryClient();
  const { isLoading: isMarking, mutate: markasdone } = useMutation({
    mutationFn: markasdoneAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });
      toast.success("The task is done");
    },
    onError: (err) => toast.error(err.message),
  });
  return { isMarking, markasdone };
}
