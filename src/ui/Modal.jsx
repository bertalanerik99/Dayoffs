import { getDay, getISODay, getMonth, getYear } from "date-fns";
import { createContext, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import styled from "styled-components";
import { Months, days } from "../utils/dateHelpers";
import ModalBody from "./ModalBody";

import { Button } from "primereact/button";
import { ButtonGroup } from "primereact/buttongroup";
import React from "react";

import "../utils/index.css";
import { useChangeSchedule } from "../features/Schedule/useChangeSchedule";
import { updateJson } from "../services/updateJSON";
import { useQueryClient } from "@tanstack/react-query";
import Spinner from "./Spinner";

import {
  positions1,
  positions2,
  findNameByCode1,
  findNameByCode2,
} from "../utils/positionHelpers";
const StyledModal = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--Surface-a20);
  border: 3px solid var(--Primary-a20);
  border-radius: 2rem;
  //box-shadow: var(--shadow-lg);
  padding: 3.2rem 1.6rem;
  transition: all 0.5s;
  cursor: default;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const ButtonX = styled.button`
  background: none;
  border: none;
  padding: 0.4rem;
  border-radius: var(--border-radius-sm);
  transform: translateX(0.8rem);
  transition: all 0.2s;
  position: absolute;
  top: 1.2rem;
  right: 1.9rem;
  cursor: pointer;
  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    /* Sometimes we need both */
    /* fill: var(--color-grey-500);
    stroke: var(--color-grey-500); */
    color: var(--color-grey-500);
  }
`;
const StyledH2 = styled.h2`
  font-weight: 900;
`;
function Modal({ onClose, actualDate, schedule }) {
  console.log(schedule);
  const queryClient = useQueryClient();
  const year = getYear(actualDate);
  const month = getMonth(actualDate);

  const [attendance, setAttendance] = useState({
    name: findNameByCode1(`${schedule.attendance}`),
    code: `${schedule.attendance}`,
  });
  const [extraEvent, setExtraEvent] = useState({
    name: findNameByCode2(`${schedule.extraEvent}`),
    code: `${schedule.extraEvent}`,
  });

  const data = queryClient.getQueryData(["Schedule", year, month]);
  const userdata = queryClient.getQueryData(["user"]).id;
  const newdata = updateJson({
    actualDate,
    schedule,
    attendance,
    extraEvent,
    data,
  });

  const { changeSchedule, isChangeing } = useChangeSchedule({
    year,
    month,
    newdata,
    userdata,
  });

  return (
    <Overlay>
      <StyledModal>
        <ButtonX onClick={onClose}>
          <IoCloseSharp />
        </ButtonX>
        <StyledH2>
          {getYear(actualDate)} {Months[getMonth(actualDate)]}{" "}
          {getDay(actualDate) + 2}.
        </StyledH2>
        <h4>{days[getISODay(actualDate) - 1]}</h4>

        <ModalBody
          attendance={attendance}
          setSelectedPosition={setAttendance}
          setExtraEvent={setExtraEvent}
          positions1={positions1}
          positions2={positions2}
        />

        <div className="card flex justify-content-center mt-3">
          <ButtonGroup>
            <Button
              disabled={isChangeing}
              label="Save"
              icon="pi pi-check"
              className="p-2 bg-primary-reverse	"
              onClick={changeSchedule}
            />

            <Button
              disabled={isChangeing}
              label="Cancel"
              icon="pi pi-times"
              className="p-2"
              onClick={onClose}
            />
          </ButtonGroup>
        </div>
      </StyledModal>
    </Overlay>
  );
}

export default Modal;
