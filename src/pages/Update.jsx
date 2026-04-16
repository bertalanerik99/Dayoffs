import Input from "../ui/Input";
import Form from "../ui/Form";
import FormRow from "../ui/FormRow";
import { useNewPassword } from "../features/authentication/useNewPassword";
import { useForm } from "react-hook-form";
import Spinner from "../ui/Spinner";
import Button from "../ui/Button";
import styled from "styled-components";
import Heading from "../ui/Heading";
import FormRowVertical from "../ui/FormRowVertical";

const Layout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50);
`;
function Recover() {
  const { register, formState, handleSubmit, getValues } = useForm();
  const { errors } = formState;
  const { isLoading, mutate } = useNewPassword();
  if (isLoading) {
    return <Spinner />;
  }
  function onSubmit({ password }) {
    mutate(password);
  }
  return (
    <Layout>
      <Form onSubmit={handleSubmit(onSubmit)} type="login">
        <FormRow>
          <Heading as="h2">Enter the new password</Heading>
        </FormRow>
        <FormRowVertical label="Password:" error={errors?.password?.message}>
          <Input
            type="password"
            id="password"
            {...register("password", {
              required: "This field is required",

              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{13,}$/,
                message:
                  "Password must contain at least 1 uppercase, 1 lowercase, 1 number, 1 symbol and be at least 13 characters",
              },
            })}
          ></Input>
        </FormRowVertical>
        <FormRowVertical
          label="Repeated password:"
          error={errors?.passwordConfirm?.message}
        >
          <Input
            type="password"
            id="passwordConfirm"
            {...register("passwordConfirm", {
              required: "This field is required",
              validate: (value) =>
                value === getValues().password || "Passwords need to match",
            })}
          />
        </FormRowVertical>
        <Button>Reset password</Button>
      </Form>
    </Layout>
  );
}

export default Recover;
