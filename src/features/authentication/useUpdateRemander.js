import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { changeRemainder } from "../../services/apiAuth";

export function useUpdateRemainder() {
  const queryClient = useQueryClient();
  const { mutate: updateRemainder, isLoading: isUpdating } = useMutation({
    mutationFn: changeRemainder,
    onSuccess: () => {
      toast.success("Remainder successfully updated");
      queryClient.setQueryData(["remainder"]);
    },
    onError: (err) => toast.error(err.message),
  });
  return { updateRemainder, isUpdating };
}
