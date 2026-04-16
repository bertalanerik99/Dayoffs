import Table from "../../ui/Table";
import useGetTasks from "./useGetTasks";
import Spinner from "../../ui/Spinner";
import TaskRow from "./TaskRow";
import { useUser } from "../authentication/useUser";
import { useSearchParams } from "react-router";
import { filter, priofilter } from "../../services/filter";
import Pagination from "../../ui/Pagination";

function TaskTable() {
  const { user } = useUser();
  const [searchParams] = useSearchParams();
  const { data, isLoading, count } = useGetTasks();
  if (isLoading) {
    return <Spinner />;
  }
  // const filterValue = searchParams.get("status") || "all";
  // const prioValue = searchParams.get("prio") || "all";

  // let priofilteredTask = priofilter({ data, prioValue });
  // let filteredTasks = filter({ priofilteredTask, filterValue });

  // const sortBy = searchParams.get("sortBy") || "DueDate-asc";
  // const [field, direction] = sortBy.split("-");
  // const modifier = direction === "asc" ? 1 : -1;

  // const sortedTask = filteredTasks.sort(
  //   (a, b) => (new Date(a[field]) - new Date(b[field])) * modifier
  // );

  return (
    <Table columns="3rem 1fr 1fr 1fr 1fr 1fr 1fr 10rem">
      <Table.Header>
        <div></div>
        <div>Responsible</div>
        <div>Created at</div>
        <div>Due Date</div>
        <div>Status</div>
        <div>Priority</div>
        <div>Description</div>
        <div></div>
      </Table.Header>
      <Table.Body
        data={data}
        render={(data) => <TaskRow data={data} key={data.id}></TaskRow>}
      ></Table.Body>
      <Table.Footer>
        <Pagination count={count}></Pagination>
      </Table.Footer>
    </Table>
  );
}

export default TaskTable;
