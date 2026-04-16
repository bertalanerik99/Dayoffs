import { useMutation, useQueryClient } from "@tanstack/react-query";
import { markasarchived } from "../../services/apiTasks";
import toast from "react-hot-toast";

export function useArchive() {
  const queryClient = useQueryClient();
  const { isLoading: isLoadingArchive, mutate: archive } = useMutation({
    mutationFn: markasarchived,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["Tasks"],
      });
      toast.success("Sucesfully archived");
    },
  });
  return { isLoadingArchive, archive };
}
