import Input from "../ui/Input";
import Form from "../ui/Form";
import FormRow from "../ui/FormRow";
import Button from "../ui/Button";

import { useForm } from "react-hook-form";
import { useResetpassword } from "../features/authentication/useResetPassword";
import Spinner from "../ui/Spinner";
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
  const { register, formState, handleSubmit, reset } = useForm();
  const { errors } = formState;
  const { isLoading, mutate } = useResetpassword();
  if (isLoading) {
    return <Spinner />;
  }
  function onSubmit({ email }) {
    mutate(email);
  }
  return (
    <Layout>
      <Form onSubmit={handleSubmit(onSubmit)} type="login">
        <FormRow>
          <Heading as="h2">Reset the password</Heading>
        </FormRow>
        <FormRowVertical label="Email:" error={errors?.email?.message}>
          <Input
            type="email"
            id="email"
            {...register("email", {
              required: "This field is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Provide a valid e-mail address",
              },
            })}
          ></Input>
        </FormRowVertical>
        <Button>Reset password</Button>
      </Form>
    </Layout>
  );
}

export default Recover;
