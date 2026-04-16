import Button from "../../ui/Button";
import Table from "../../ui/Table";
import { DateFormater } from "../../utils/dateHelpers";
import { MdDeleteForever } from "react-icons/md";
import { TbEdit } from "react-icons/tb";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { CgDetailsMore } from "react-icons/cg";
import { PiArchiveDuotone } from "react-icons/pi";
import ConfirmArchive from "../../ui/ConfirmArchive";
import PopUpModal from "../../ui/PopUpModal";
import CreateTasks from "./CreateTasks";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Tag from "../../ui/Tag";
import ConfirmMarkAsDone from "../../ui/ConfirmMarkAsDone";
import { useMarkAsDoneTask } from "../../features/tasks/useMarkAsDoneTask";
import { useDeleteTask } from "./useDeleteTask";
import Heading from "../../ui/Heading";
import { useArchive } from "./useArchive";
import Prio from "../../ui/Prio";
import { Avatar } from "../../ui/UserAvatar";
function TaskRow({
  data: {
    id,
    DueDate,
    created_at,
    Description,
    Status,
    Priority,
    Eligibility: { Name },
  },
}) {
  const { remove, isDeleting } = useDeleteTask();
  const { markasdone, isMarking } = useMarkAsDoneTask();
  const { archive, isLoadingArchive } = useArchive();
  return (
    <Table.Row>
      <span>
        <Avatar src={"default-user.jpg"} />
      </span>
      <span>
        <b>{Name}</b>
      </span>
      <span>{DateFormater(created_at)}</span>
      <span>{DateFormater(DueDate)}</span>
      <Tag color={Status}>{Status}</Tag>
      <Prio color={Priority}>{Priority}</Prio>
      <span>{Description}</span>
      <span>
        <PopUpModal>
          <PopUpModal.Open>
            <Button size="small" variation="danger" disabled={isDeleting}>
              <MdDeleteForever />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window>
            <ConfirmDelete
              resourceName="Task"
              disabled={isDeleting}
              onConfirm={() => remove(id)}
            />
          </PopUpModal.Window>
          <PopUpModal.Open opens="edit">
            <Button size="small" variation="warning">
              <TbEdit />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="edit">
            <CreateTasks />
            {/* Még ezt a részt meg kell csinálni */}
          </PopUpModal.Window>

          <PopUpModal.Open opens="markasdone">
            <Button size="small" variation="success">
              <IoCheckmarkDoneSharp />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="markasdone">
            {Status !== "done" ? (
              <ConfirmMarkAsDone
                disabled={isMarking}
                onConfirm={() => markasdone(id)}
              />
            ) : (
              <Heading as="h2"> This task is already marked as done</Heading>
            )}
          </PopUpModal.Window>

          <PopUpModal.Open opens="archive">
            <Button size="small" variation="archived">
              <PiArchiveDuotone />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="archive">
            <ConfirmArchive
              resourceName="task"
              disabled={isLoadingArchive || Status !== "done"}
              onConfirm={() => archive(id)}
            />
          </PopUpModal.Window>
        </PopUpModal>
      </span>
    </Table.Row>
  );
}

export default TaskRow;
