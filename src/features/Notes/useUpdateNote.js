import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNote } from "../../services/apiNotes";
import toast from "react-hot-toast";
export function useUpdateNote({ year, month }) {
  const queryClient = useQueryClient();
  const { mutate: update, isLoading: isUpdating } = useMutation({
    mutationFn: updateNote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notes", year, month],
      });
      toast.success("You sucessfull updated your notes.");
    },
  });
  return { update, isUpdating };
}
