import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reopen as reopenAPI } from "../../services/apiTasks";
import toast from "react-hot-toast";

export function useReopen() {
  const queryClient = useQueryClient();
  const { mutate: reopen, isLoading: reOpening } = useMutation({
    mutationFn: reopenAPI,
    onSuccess: () => {
      toast.success("Task sucessfully reopened");
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });
    },
  });
  return { reopen, reOpening };
}
