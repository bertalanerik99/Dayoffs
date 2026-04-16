import Table from "../../ui/Table";
import Tag from "../../ui/Tag";
import { DateFormater } from "../../utils/dateHelpers";

function TodoRow({
  data: { TaskName, DueDate, Completed_at, Description, Status },
}) {
  return (
    <Table.Row>
      <span>{TaskName}</span>
      <span>{DateFormater(DueDate)}</span>
      <span>{DateFormater(Completed_at)}</span>
      <Tag color={Status}>{Status}</Tag>
      <span>
        {Description.length < 15
          ? Description
          : Description.slice(0, 15) + "..."}
      </span>
    </Table.Row>
  );
}

export default TodoRow;
