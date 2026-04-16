import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { resetPassword } from "../../services/apiAuth";

export function useResetpassword() {
  const { isLoading, mutate } = useMutation({
    mutationFn: resetPassword,
    onSuccess: () =>
      toast.success(
        "Password sucessfully reseted. Check your email to set up a new password"
      ),
  });
  return { isLoading, mutate };
}
