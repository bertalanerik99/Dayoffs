import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addNote } from "../../services/apiNotes";
import toast from "react-hot-toast";
export function useAddNote({ year, month }) {
  const queryClient = useQueryClient();
  const { mutate: add, isLoading: isAdding } = useMutation({
    mutationFn: addNote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notes", year, month],
      });
      queryClient.invalidateQueries({
        queryKey: ["notesPag", year, month],
        exxact: false, // nem kell hogy a key teljesen megegyezen
      });
      toast.success("You sucessfull added a new note.");
    },
  });
  return { add, isAdding };
}
