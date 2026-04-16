import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useChangeSchedule } from "../Schedule/useChangeSchedule";
import { CalendarContext } from "../../pages/HomePage";
import { updateJson } from "../../services/updateJSON";
import styled from "styled-components";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Button from "../../ui/Button";
import {
  positions1,
  positions2,
  positions3,
} from "../../utils/positionHelpers";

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

function PositionForm({ actualDate, info }) {
  const { year, month, ID, data, setShowModal } = useContext(CalendarContext);
  const { changeSchedule, isChangeing } = useChangeSchedule({ year, month });
  const { register, formState, handleSubmit, watch } = useForm();
  const { errors } = formState;
  console.log(info);
  const attendance = watch("attendance");
  const extraevent = watch("extraevent");
  const standbyevent = watch("standbyevent");
  function onSubmit({ attendance, extraevent, standbyevent }) {
    const newdata = updateJson({
      attendance,
      extraevent,
      standbyevent,
      actualDate,
      data,
    });

    changeSchedule({ year, month, newdata, ID });
    setShowModal(false);
  }

  const validateDropdown = () => {
    const isAttendance = attendance === "O" || attendance === "HO"; //true ha ezek
    const isStandby = extraevent !== "default"; //true ha nem alap
    const isExtraEvent = standbyevent !== "default"; // true ha ne, alap

    if ((!isAttendance && isStandby) || (!isAttendance && isExtraEvent)) {
      return "In case of dayoff (D1, D2, D0, PL) the extraevent and the stanbyevent must be unselected.";
    }
    //Kell alapértlmezett érték az első mezőnek
    if (isAttendance && isExtraEvent && isStandby) {
      return "Only one of the last two dropdowns can be selected.";
    }

    return true;
  };

  return (
    <Form type="modal" onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Attendance:">
        <Styledselect
          id="attendance"
          {...register("attendance")}
          defaultValue={info.attendance}
        >
          {positions1.map((position) => (
            <option key={position.code} value={position.code}>
              {position.name}
            </option>
          ))}
        </Styledselect>
      </FormRow>

      <FormRow label="Extra Event:" error={errors?.extraevent?.message}>
        <Styledselect
          id="extraevent"
          {...register("extraevent", {
            validate: validateDropdown,
          })}
        >
          <option value="default">Select Extra Event</option>
          {positions2.map((position) => (
            <option key={position.code} value={position.code}>
              {position.name}
            </option>
          ))}
        </Styledselect>
      </FormRow>

      <FormRow label="Standby Event:" error={errors?.extraevent?.message}>
        <Styledselect
          id="standbyevent"
          {...register("standbyevent", { validate: validateDropdown })}
        >
          <option value="default">Select Standby Event</option>
          {positions3.map((position) => (
            <option key={position.code} value={position.code}>
              {position.name}
            </option>
          ))}
        </Styledselect>
      </FormRow>
      <FormRow>
        <Button disabled={isChangeing}>Save</Button>
      </FormRow>
    </Form>
  );
}

export default PositionForm;
