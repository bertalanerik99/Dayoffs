import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { FloatLabel } from "primereact/floatlabel";
import { InputTextarea } from "primereact/inputtextarea";
import { CalendarContext } from "../../pages/HomePage";
import { useUser } from "../authentication/useUser";
import { useAddNote } from "./useAddNote";
import { useUpdateNote } from "./useUpdateNote";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import Spinner from "../../ui/Spinner";
import FormRow from "../../ui/FormRow";

function AddNote({ date }) {
  const { year, month, notes } = useContext(CalendarContext);
  const { user, isLoading } = useUser();
  const { register, handleSubmit, watch } = useForm();
  const { add, isAdding } = useAddNote({ year, month });
  const { update, isUpdating } = useUpdateNote({ year, month });

  const [changed, setChanged] = useState(false);

  const noteForTheDay = notes.find((note) => note.Date === date);

  if (isLoading || isAdding || isUpdating) {
    return <Spinner></Spinner>;
  }
  function onSubmit({ note }) {
    if (noteForTheDay === undefined) {
      add({
        UID: user.id,
        note,
        date,
      });
    } else {
      update({
        id: noteForTheDay.id,
        note,
      });
    }
  }

  function handleChange(e) {
    setChanged(true);
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <div className="card flex justify-content-center">
        <FloatLabel>
          <InputTextarea
            id="note"
            {...register("note", {
              validate: (value) =>
                value.trim().length > 0 || "Input must be at least 1 character",
            })}
            rows={5}
            cols={45}
            defaultValue={noteForTheDay?.Message}
            onChange={handleChange}
          />
          <label htmlFor="description">Make some notes</label>
        </FloatLabel>
      </div>
      <FormRow>
        <Button disabled={!changed}>Save notes</Button>
      </FormRow>
    </Form>
  );
}

export default AddNote;
