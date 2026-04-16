import Button from "../../ui/Button";
import ConfirmReopen from "../../ui/ConfirmReopen";
import PopUpModal from "../../ui/PopUpModal";
import Table from "../../ui/Table";
import Tag from "../../ui/Tag";
import { DateFormater } from "../../utils/dateHelpers";
import { VscIssueReopened } from "react-icons/vsc";
import { useReopen } from "./useReopen";

function ArchicedTaskRow({
  data: {
    id,
    DueDate,
    created_at,
    Completed_at,
    Status,
    Priority,
    Eligibility: { Name },
  },
}) {
  const { reopen, reOpening } = useReopen();
  return (
    <Table.Row>
      <span>{Name}</span>
      <span>{DateFormater(created_at)}</span>
      <span>{DateFormater(DueDate)}</span>
      <span>{Completed_at && DateFormater(Completed_at)}</span>
      <Tag color={Status}>{Status}</Tag>
      <span>
        <PopUpModal>
          <PopUpModal.Open opens="reopen">
            <Button size="small">
              <VscIssueReopened />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="reopen">
            <ConfirmReopen disabled={reOpening} onConfirm={() => reopen(id)} />
          </PopUpModal.Window>
        </PopUpModal>
      </span>
    </Table.Row>
  );
}

export default ArchicedTaskRow;
