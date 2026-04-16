import styled from "styled-components";
import { useReadSchedule } from "../features/Schedule/useReadSchedule";
import { getCurrentUser } from "../services/apiAuth";
import { useUser } from "../features/authentication/useUser";
import { useState } from "react";
import Modal from "./Modal";

const StyledDayTrue = styled.td`
  background-color: var(--Surface-a10);

  color: var(--Text-color);
  font-weight: 900;
  font-size: 1.4rem;
  border-radius: 1rem;
  text-align: center;
  height: 7rem;
  width: 7rem;
  cursor: pointer;
`;
const StyledDayFalse = styled.td`
  background-color: var(--Surface-a10);

  color: var(--Text-color);
  font-weight: 900;
  font-size: 1.4rem;
  border-radius: 1rem;
  height: 6rem;
  width: 6rem;
  background-color: orangered;
`;

function Day({ children, dayInfo, schedule }) {
  const [showModal, setShowModal] = useState(false);

  if (dayInfo.isActualMonth === true) {
    return (
      <>
        <StyledDayTrue>
          <span onClick={() => setShowModal(!showModal)}>{children}</span>
          <span>
            {showModal && (
              <Modal
                onClose={() => setShowModal(false)}
                actualDate={dayInfo.actualDate}
                schedule={schedule}
              />
            )}
          </span>
        </StyledDayTrue>
      </>
    );
  } else {
    return <StyledDayFalse>{children} </StyledDayFalse>;
  }
}

export default Day;
