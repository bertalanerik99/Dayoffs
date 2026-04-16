import styled from "styled-components";
import Button from "./Button";
import Heading from "./Heading";
const StyledDiv = styled.div`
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
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;
function ConfirmMarkAsDone({ onConfirm, disabled, onCloseModal }) {
  return (
    <StyledDiv>
      <Heading as="h2">Mark as Done</Heading>
      <p>Are you sure you want to mark this task as done?</p>
      <div>
        <Button
          disabled={disabled}
          onClick={onCloseModal}
          variation="secondary"
        >
          Cancel
        </Button>
        <Button onClick={onConfirm} disabled={disabled} variation="danger">
          Mark as Done
        </Button>
      </div>
    </StyledDiv>
  );
}

export default ConfirmMarkAsDone;
