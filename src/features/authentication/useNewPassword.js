import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { newPassword } from "../../services/apiAuth";

export function useNewPassword() {
  const navigate = useNavigate();
  const { mutate, isLoading } = useMutation({
    mutationFn: newPassword,
    onSuccess: () => {
      toast.success("Sucesfully created a new password");
      navigate("/login");
    },
  });
  return { isLoading, mutate };
}
