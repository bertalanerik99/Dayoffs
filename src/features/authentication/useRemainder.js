import { useQuery } from "@tanstack/react-query";
import { getRmainder } from "../../services/apiAuth";

export function useRemainder() {
  const { data: { data } = {}, isLoading } = useQuery({
    queryKey: ["reaminder"],
    queryFn: getRmainder,
  });
  return { data, isLoading };
}
