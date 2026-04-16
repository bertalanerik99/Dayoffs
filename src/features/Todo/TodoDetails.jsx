import styled from "styled-components";
import Heading from "../../ui/Heading";
import { DateFormater } from "../../utils/dateHelpers";
import Button from "../../ui/Button";
import Prio from "../../ui/Prio";
const StyledDetails = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }

  & div {
    display: flex;
    justify-content: flex-start;
    gap: 1.2rem;
  }
`;
function TodoDetails({ data, disabled, onCloseModal }) {
  return (
    <StyledDetails>
      <Heading as="h1">{data.TaskName}</Heading>
      <div>
        <b>Description:</b>
        <p>{data.Description}</p>
      </div>
      <div>
        <b>Creation Date: </b>
        <p>{DateFormater(data.created_at)}</p>
      </div>
      <div>
        <b>DueDate: </b>
        <p>{DateFormater(data.DueDate)}</p>
      </div>
      <div>
        <b>Priority:</b>
        <Prio color={data.Priority}>{data.Priority}</Prio>
      </div>
      <Button variation="primary" disabled={disabled} onClick={onCloseModal}>
        Cancel
      </Button>
    </StyledDetails>
  );
}

export default TodoDetails;
