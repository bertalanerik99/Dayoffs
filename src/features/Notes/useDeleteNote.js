import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deletenote } from "../../services/apiNotes";

export function useDeleteNote({ year, month }) {
  const queryClient = useQueryClient();
  const { mutate: deleteNote, isLoading: isDeletingNote } = useMutation({
    mutationFn: deletenote,
    onSuccess: () => {
      toast.success("Sucesfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["notes", year, month],
      });
      queryClient.invalidateQueries({
        queryKey: ["notesPag", year, month],
        exxact: false, // nem kell hogy a key teljesen megegyezen
      });
    },
  });
  return { deleteNote, isDeletingNote };
}
