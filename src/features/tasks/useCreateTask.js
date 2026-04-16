import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createTask } from "../../services/apiTasks";

export function useCreateTask() {
  const queryClient = useQueryClient();
  const { mutate: create, isLoading: isCreating } = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Tasks"] });
      toast.success("Task succesfully created");
    },
    // onError: (err) => {
    //   toast.error("There was a problem creating a new task");
    //   console.log(err.message);
    //   throw new Error(err.message);
    // },
  });
  return { create, isCreating };
}
