import styled from "styled-components";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Button from "../../ui/Button";
import Spinner from "../../ui/Spinner";
import { useForm } from "react-hook-form";
import { getTodaysDate } from "../../utils/dateHelpers";
import { useAllUser } from "../NewUser/useAllUser";
import { useCreateTask } from "./useCreateTask";

const StyledDate = styled.span`
  font-weight: bold;
`;
const Styledselect = styled.select`
  border-radius: 0.5rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--bordr-radius-sm);
  box-shadow: var(--shadow-sm);
  color: var(--color-grey-700);
  border-radius: 10px;
`;
const StyledTextarea = styled.textarea`
  resize: none;
  height: 7rem;
  padding: 0.4em;
  border: 1px solid var(--color-grey-300);
  background-color: var(--color-grey-0);
  border-radius: var(--bordr-radius-sm);
  box-shadow: var(--shadow-sm);
  color: var(--color-grey-700);
  border-radius: 10px;
  &:focus {
    outline: 1px solid var(--color-grey-700);
  }
`;

function CreateTasks({ onCloseModal }) {
  const { create, isCreating } = useCreateTask();
  const { register, formState, handleSubmit, reset } = useForm();
  const { errors } = formState;
  const { users, isLoading } = useAllUser();
  if (isLoading || isCreating) {
    return <Spinner />;
  }
  function onSubmit({ taskname, responsible, duedate, description, prio }) {
    create(
      {
        prio,
        taskname,
        responsible,
        duedate,
        description,
      },
      {
        onSettled: reset,
      }
    );
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Task Name:" error={errors?.taskname?.message}>
        <Input
          type="text"
          id="taskname"
          {...register("taskname", { required: "This field is required" })}
        />
      </FormRow>

      <FormRow label="Responsible:" error={errors?.responsible?.message}>
        <Styledselect
          id="resopnsible"
          {...register("responsible", {
            validate: (value) =>
              value !== "default" || "Please select a co-worker from the list",
          })}
          defaultValue="default"
        >
          {users.map((user) => (
            <option key={user.id} value={user.UID}>
              {user.Name}
            </option>
          ))}

          <option value="default" disabled>
            Select a co-worker
          </option>
        </Styledselect>
      </FormRow>
      <FormRow label="Priority:">
        <Styledselect id="prio" {...register("prio")} defaultValue="low">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Styledselect>
      </FormRow>
      <FormRow label="Due Date:" error={errors?.duedate?.message}>
        <Input
          type="date"
          id="duedate"
          {...register("duedate", {
            validate: (value) =>
              new Date(value) > new Date() || "Select a future date",
          })}
        />
      </FormRow>

      <FormRow label="Today's Date:">
        <StyledDate>{getTodaysDate()}</StyledDate>
      </FormRow>

      <FormRow label="Description:" error={errors?.description?.message}>
        <StyledTextarea
          id="description"
          {...register("description", {
            required: "Please fill up the section",
          })}
        ></StyledTextarea>
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          variation="secondary"
          onClick={reset}
          disabled={isCreating}
        >
          Reset
        </Button>
        <Button disabled={isCreating}>Create a new task</Button>
      </FormRow>
    </Form>
  );
}

export default CreateTasks;
