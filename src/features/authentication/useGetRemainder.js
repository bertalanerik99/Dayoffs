import { useQuery } from "@tanstack/react-query";
import { getRemainderForChange } from "../../services/apiAuth";

export function useGetRemainder({ UID }) {
  const {
    data: { data } = {},
    error,
    isLoading,
  } = useQuery({
    queryKey: ["remainder"],
    queryFn: () => getRemainderForChange({ UID }),
  });
  return { data, error, isLoading };
}
