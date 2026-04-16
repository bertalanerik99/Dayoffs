import { useSearchParams } from "react-router";
import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import { useUser } from "../authentication/useUser";
import TodoRow from "./TodoRow";
import useGetTodoList from "./useGetTodoList";
import { filter, priofilter } from "../../services/filter";

function ToDoTable({ search }) {
  const { user } = useUser();
  const { todo, isLoading } = useGetTodoList({ ID: user.id });
  const [searchParams] = useSearchParams();
  if (isLoading) {
    return <Spinner />;
  }
  // const filterValue = searchParams.get("status") || "all";
  // let filteredTodos = filter({ filterValue, data: todo });
  const filterValue = searchParams.get("status") || "all";
  const prioValue = searchParams.get("prio") || "all";

  let priofilteredTask = priofilter({ data: todo, prioValue });
  let filteredTodos = filter({ priofilteredTask, filterValue });
  let searchedFilteredTodos = filteredTodos.filter((task) =>
    task.TaskName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Table columns="1fr 1fr 1fr 1fr 1fr 1fr 1fr">
      <Table.Header>
        <div>Name</div>
        <div>Created at</div>
        <div>Due Date</div>
        <div>Status</div>
        <div>Priority</div>
        <div>Description</div>
        <div></div>
      </Table.Header>
      <Table.Body
        data={searchedFilteredTodos}
        render={(data) => <TodoRow data={data} key={data.id} />}
      ></Table.Body>
    </Table>
  );
}

export default ToDoTable;
