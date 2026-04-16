import { useContext, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import AddNote from "../features/Notes/AddNote";
import styled from "styled-components";
import { CalendarContext } from "../pages/HomePage";
import { DateConverter, DateFormater, days } from "../utils/dateHelpers";
import { getDay, getISODay } from "date-fns";
import Button from "../ui/Button";
import PositionForm from "../features/Homepage/PositionForm";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router";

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
const StyledContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;
const StyledContainerForTask = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: bold;
  padding: 1rem;
`;
const StyledDiv = styled.div`
  margin-top: 5rem;
  height: 90%;
  //width: 80rem;
  background-color: white;
  border-radius: 2rem;
  background-color: var(--color-grey-0);
  border: 3px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
`;
const Header = styled.div`
  display: grid;
  grid-template-columns: 90% 10%;
  padding: 1rem;
`;
const ButtonX = styled.button`
  background: none;
  border: none;
  cursor: pointer;
`;
const Title = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.4rem;
`;
const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 2rem;
`;

function HomePageModal({ data }) {
  const { tasks } = useContext(CalendarContext);
  const dayitem = data.dayitem;
  const info = data.info;
  const hasTask = tasks.some(
    (task) => task.DueDate === DateConverter(dayitem.actualDate)
  );
  const { setShowModal } = useContext(CalendarContext);
  const navigate = useNavigate();

  return (
    <Overlay>
      <StyledContainer>
        <StyledDiv>
          <Header>
            <Title>
              {DateFormater(dayitem.actualDate)} (
              {days[getISODay(dayitem.actualDate) - 1]})
            </Title>
            <ButtonX>
              <IoCloseOutline size={50} onClick={() => setShowModal(false)} />
            </ButtonX>
          </Header>
          <FormContainer>
            <PositionForm actualDate={dayitem.actualDate} info={info} />
          </FormContainer>
          <AddNote date={DateConverter(dayitem.actualDate)} />
          <StyledContainerForTask>
            {hasTask ? (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <p>
                  <b style={{ marginRight: "0.6rem" }}>
                    You have a task for today.{" "}
                  </b>
                </p>
                <Button size="small" onClick={() => navigate("/todo")}>
                  Go to Tasks
                  <FaArrowRight />
                </Button>
              </span>
            ) : (
              <p>You do not have a task for this day.</p>
            )}
          </StyledContainerForTask>
        </StyledDiv>
      </StyledContainer>
    </Overlay>
  );
}

export default HomePageModal;
