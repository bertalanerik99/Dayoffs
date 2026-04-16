import { useQuery } from "@tanstack/react-query";
import { getNotes } from "../../services/apiNotes";
import toast from "react-hot-toast";

export function useGetNotes({ UID, startDate, endDate, year, month }) {
  const { data: { data } = {}, isLoading } = useQuery({
    queryKey: ["notes", year, month],
    queryFn: () => getNotes({ UID, startDate, endDate }),
    onError: (err) => toast.error(err.message),
  });
  return { data, isLoading };
}
