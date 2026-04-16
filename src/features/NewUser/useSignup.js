import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup as signupApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const queryClient = useQueryClient();
  const { mutate: signup, isLoading } = useMutation({
    mutationFn: signupApi,
    onSuccess: (user) => {
      queryClient.invalidateQueries({ queryKey: ["allusers"] });
      console.log(user);
      toast.success("Account succesfully created");
    },
    onError: (error) => {
      toast.error("Unsucessfull signup");
      console.log(error.message);
    },
  });
  return { signup, isLoading };
}
