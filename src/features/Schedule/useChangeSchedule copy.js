import { useQuery, useQueryClient } from "@tanstack/react-query";
import { updateJson } from "../../services/updateJSON";
import { updateSchedule } from "../../services/apiSchedule";
import toast from "react-hot-toast";

//nem kell, useMutationnal kiváltottam
export function useChangeSchedule({
  shouldFetch,
  year,
  month,
  newdata,
  userdata: ID,
}) {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({
    queryKey: ["change"],
    queryFn: () => updateSchedule({ year, month, newdata, ID }),
    enabled: !!shouldFetch,
    onSuccess: () => {
      toast.success("Schedule was sucessfully updated");
      //   queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { data, isLoading, error };
}
