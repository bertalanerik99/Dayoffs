import AddTask from "../features/tasks/AddTask";

import TaskTable from "../features/tasks/TaskTable";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import TaskTableOperations from "../features/tasks/TaskTableOperations";
import ArchicedTaskTable from "../features/tasks/ArchicedTaskTable";
function Tasks() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Tasks</Heading>
        <TaskTableOperations />
      </Row>

      <TaskTable />
      <Row type="horizontal">
        <Heading as="h2">Archived tasks</Heading>
        <AddTask />
      </Row>
      <ArchicedTaskTable />
    </>
  );
}

export default Tasks;
