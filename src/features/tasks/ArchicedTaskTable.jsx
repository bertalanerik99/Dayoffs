import Pagination from "../../ui/Pagination";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import ArchicedTaskRow from "./ArchicedTaskRow";
import TaskRow from "./TaskRow";
import { useGetArchivedTaskList } from "./useGetArchivedTaskList";

function ArchicedTaskTable() {
  const { data, isLoading } = useGetArchivedTaskList();
  if (isLoading) return <Spinner />;
  return (
    <Table columns="1fr 1fr 1fr 1fr 1fr 1fr ">
      <Table.Header>
        <div>Responsible</div>
        <div>Created at</div>
        <div>Due Date</div>
        <div>Complated at</div>
        <div>Status</div>

        <div></div>
      </Table.Header>
      <Table.Body
        data={data}
        render={(data) => (
          <ArchicedTaskRow data={data} key={data.id}></ArchicedTaskRow>
        )}
      ></Table.Body>
    </Table>
  );
}

export default ArchicedTaskTable;
