import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createMonthlySchedule } from "../../services/apiSchedule";
import toast from "react-hot-toast";
import { Months } from "../../utils/dateHelpers";

export function useCreateSchedule({ thisYear, thisMonth }) {
  const queryClient = useQueryClient();
  const { mutate: create, isLoading: iscreating } = useMutation({
    mutationFn: createMonthlySchedule,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ScheduleExsist", thisYear, thisMonth],
      });
      toast.success(
        `Schedule for ${Months[thisMonth]} is successfully created.`
      );
    },
    onError: () => toast.error("Something went wrong, please try again."),
  });
  return { create, iscreating };
}
export default useCreateSchedule;
