import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../../services/apiTasks";
import toast from "react-hot-toast";

export function useDeleteTask() {
  const queryClient = useQueryClient();
  const { isLoading: isDeleting, mutate: remove } = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });
      toast.success("Sucessfully deleted");
    },
    onError: (err) => toast.error(err.message),
  });
  return { isDeleting, remove };
}
