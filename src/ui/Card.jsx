import { createContext, useContext } from "react";
import styled from "styled-components";
import SpinnerMini from "./SpinnerMini";
import Spinner from "./Spinner";
import Button from "./Button";
import useCreateSchedule from "../features/Schedule/useCreateSchedule";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { useReadAllSchedule } from "../features/Schedule/useReadAllScedule";
import { createJson } from "../services/createJSON";
import { useUser } from "../features/authentication/useUser";

const StyledCard = styled.div`
  border: 2px solid var(--color-grey-200);
  background-color: var(--color-grey-0);
  border-radius: 0.8rem;
  width: 15rem;
  height: 15rem;
  display: grid;
  justify-content: center;
  align-items: center;
  color: var(--color-grey-700);
  box-shadow: var(--shadow-md);
`;
const StyledYear = styled.div`
  text-align: center;
  font-weight: 700;
  font-size: 1.4rem;
  padding: 0.2rem;
`;
const StyledMonth = styled.div`
  text-align: center;
  font-size: 2rem;
  font-weight: 900;
`;
const StyledMessage = styled.p`
  text-align: center;
`;
const StyledGenerate = styled.div`
  max-width: 10rem;
  display: grid;
  grid-template-columns: 8rem;
  margin: auto;
  justify-content: center;
`;
const CardContext = createContext();
function Card({ children, thisYear, thisMonth }) {
  const { user, isLoading: isLoading2 } = useUser();
  const { data, isLoading } = useReadAllSchedule({
    ID: user.id,
    year: thisYear,
    month: thisMonth,
  });
  const { create, isCreating } = useCreateSchedule({
    thisYear,
    thisMonth,
  });

  if (isCreating || isLoading || isLoading2) {
    return <Spinner></Spinner>;
  }

  function handleClick() {
    const newdata = createJson({ year: thisYear, month: thisMonth });
    create({ year: thisYear, month: thisMonth, newdata, ID: user.id });
  }
  return (
    <CardContext.Provider value={{ data, handleClick, isCreating }}>
      <StyledCard>{children}</StyledCard>
    </CardContext.Provider>
  );
}

function Year({ children }) {
  return <StyledYear>{children}</StyledYear>;
}

function Month({ children }) {
  return <StyledMonth>{children}</StyledMonth>;
}

function Generate({ children }) {
  const { data, handleClick, isCreating } = useContext(CardContext);
  return (
    <StyledGenerate>
      <span></span>
      {data.data.length === 0 ? (
        <Button size="small" onClick={handleClick} disabled={isCreating}>
          {isCreating ? <SpinnerMini /> : "Generate"}
        </Button>
      ) : (
        <Button disabled size="small" variation="success">
          <IoCheckmarkDoneSharp />
        </Button>
      )}
      <span></span>
    </StyledGenerate>
  );
}

function Message({ children }) {
  const { data } = useContext(CardContext);
  return (
    <StyledMessage>
      {data.data.length === 0 ? children : "Already created"}
    </StyledMessage>
  );
}

Card.Year = Year;
Card.Month = Month;
Card.Generate = Generate;
Card.Message = Message;

export default Card;
