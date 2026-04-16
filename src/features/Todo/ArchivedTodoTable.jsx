import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import { useUser } from "../authentication/useUser";
import { useGetArchivedTodoList } from "./useGetArchivedTodoList";
import ArchivedTodoRow from "../Todo/ArchivedTodoRow";
function ArchivedTodoTable() {
  const { user } = useUser();
  const { archivedtodo, isLoading } = useGetArchivedTodoList({ ID: user.id });
  if (isLoading) {
    return <Spinner />;
  }
  return (
    <Table columns="1fr 1fr 1fr 1fr 1fr">
      <Table.Header>
        <div>Task Name</div>
        <div>Due Date</div>
        <div>Completed at</div>
        <div>Status</div>
        <div>Description</div>
      </Table.Header>
      <Table.Body
        data={archivedtodo}
        render={(data) => <ArchivedTodoRow data={data} key={data.id} />}
      ></Table.Body>
    </Table>
  );
}

export default ArchivedTodoTable;
