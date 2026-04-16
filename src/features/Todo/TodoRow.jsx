import Button from "../../ui/Button";
import PopUpModal from "../../ui/PopUpModal";
import Table from "../../ui/Table";
import Tag from "../../ui/Tag";
import { DateFormater } from "../../utils/dateHelpers";
import { IoMdDoneAll } from "react-icons/io";
import { VscDebugStart } from "react-icons/vsc";
import { CgDetailsMore } from "react-icons/cg";
import ConfirmMarkAsDone from "../../ui/ConfirmMarkAsDone";
import ConfirmInProgress from "../../ui/ConfirmInProgress";

import Heading from "../../ui/Heading";
import { useDone } from "./useDone";
import { useInProgress } from "./useinProgress";
import Prio from "../../ui/Prio";
import TodoDetails from "./TodoDetails";
import { data } from "autoprefixer";

function TodoRow({
  data: { id, TaskName, created_at, DueDate, Description, Status, Priority },
}) {
  const { done, isLoading } = useDone();
  const { inprogress, isLoading1 } = useInProgress();
  return (
    <Table.Row>
      <span>{TaskName}</span>
      <span>{DateFormater(created_at)}</span>
      <span>{DateFormater(DueDate)}</span>
      <Tag color={Status}>{Status}</Tag>
      <Prio color={Priority}>{Priority}</Prio>
      <span>
        {Description.length < 15
          ? Description
          : Description.slice(0, 15) + "..."}
      </span>
      <span>
        <PopUpModal>
          <PopUpModal.Open opens="done">
            <Button size="small" variation="success">
              <IoMdDoneAll />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="done">
            {Status !== "done" ? (
              <ConfirmMarkAsDone
                disabled={isLoading}
                onConfirm={() => done(id)}
              />
            ) : (
              <Heading as="h2"> This task is already marked as done</Heading>
            )}
          </PopUpModal.Window>

          <PopUpModal.Open opens="inprogress">
            <Button size="small" variation="warning">
              <VscDebugStart />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="inprogress">
            {Status !== "inprogress" ? (
              <ConfirmInProgress
                disabled={isLoading1}
                onConfirm={() => inprogress(id)}
              />
            ) : (
              <Heading as="h2"> This task is already started</Heading>
            )}
          </PopUpModal.Window>

          <PopUpModal.Open opens="details">
            <Button size="small" variation="progress">
              <CgDetailsMore />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="details">
            <TodoDetails
              data={{
                id,
                TaskName,
                created_at,
                DueDate,
                Description,
                Status,
                Priority,
              }}
            ></TodoDetails>
          </PopUpModal.Window>
        </PopUpModal>
      </span>
    </Table.Row>
  );
}

export default TodoRow;
