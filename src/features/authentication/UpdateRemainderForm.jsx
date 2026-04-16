import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";

import { useUpdateUser } from "./useUpdateUser";
import { useUser } from "./useUser";
import { useGetRemainder } from "./useGetRemainder";
import Spinner from "../../ui/Spinner";
import { useState } from "react";
import { useUpdateRemainder } from "./useUpdateRemander";
import { changeRemainder } from "../../services/apiAuth";

function UpdatePasswordForm({ remainder: initialRemainder }) {
  const { user } = useUser();
  const { register, handleSubmit, formState, reset } = useForm();
  const { errors } = formState;
  const { updateRemainder, isUpdating } = useUpdateRemainder();
  const [changedRemainder, setChangeRemainder] = useState(false);

  function onSubmit({ remainder }) {
    console.log(remainder);
    if (changedRemainder) {
      updateRemainder({ remainder, UID: user.id });
    }
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Password remainder:" error={errors?.remainder?.message}>
        <Input
          type="text"
          id="remainder"
          {...register("remainder")}
          onChange={() => setChangeRemainder(true)}
          defaultValue={initialRemainder}
        />
      </FormRow>
      <FormRow>
        <Button type="reset" variation="secondary" onClick={reset}>
          Cancel
        </Button>
        <Button disabled={isUpdating || changedRemainder === false}>
          Update password
        </Button>
      </FormRow>
    </Form>
  );
}

export default UpdatePasswordForm;
