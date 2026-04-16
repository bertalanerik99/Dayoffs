import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../../services/apiAuth";

export function useAllUser() {
  const { data: { data: users } = {}, isLoading } = useQuery({
    queryKey: ["allusers"],
    queryFn: getAllUsers,
  });

  return { users, isLoading };
}
