import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { updateJson } from "../../services/updateJSON";
import { updateSchedule } from "../../services/apiSchedule";
import toast from "react-hot-toast";

export function useChangeSchedule({ year, month }) {
  const queryClient = useQueryClient();
  const { mutate: changeSchedule, isLoading: isChangeing } = useMutation({
    mutationFn: updateSchedule,
    onSuccess: () => {
      toast.success("Schedule was succesfully updated");
      queryClient.invalidateQueries({ queryKey: ["Schedule", year, month] });
    },
    onError: (err) => {
      toast.error("There was a problem updateing the Schedule");
      console.log(err.message);
      throw new Error(err.message);
    },
  });

  return { changeSchedule, isChangeing };
}
