import { useQuery } from "@tanstack/react-query";
import { getNotes, getNotesPag } from "../../services/apiNotes";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router";

export function useGetNotesForPagination({
  UID,
  startDate,
  endDate,
  year,
  month,
}) {
  const [searchParams] = useSearchParams();
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));
  const { data: { data, count } = {}, isLoading } = useQuery({
    queryKey: ["notesPag", year, month, page],
    queryFn: () => getNotesPag({ UID, startDate, endDate, page }),
  });
  return { data, isLoading, count };
}
