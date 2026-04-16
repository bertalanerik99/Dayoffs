import { useUser } from "../features/authentication/useUser";
import useGetTodoList from "../features/Todo/useGetTodoList";
import Spinner from "../ui/Spinner";
import Heading from "../ui/Heading";
import ToDoTable from "../features/Todo/ToDoTable";
import Row from "../ui/Row";
import ArchivedTodoTable from "../features/Todo/ArchivedTodoTable";
import TaskTableOperations from "../features/tasks/TaskTableOperations";
import Input from "../ui/Input";
import { useState } from "react";
function Todo() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">To-do List</Heading>
        <Input
          placeholder="Search between tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
        />
      </Row>
      <Row type="horizontal">
        <Heading as="h2">Ongoing Todos</Heading>
        <TaskTableOperations />
      </Row>
      <ToDoTable search={search} />
      <Row type="horitontal">
        <Heading as="h2">Archived List</Heading>
      </Row>
      <ArchivedTodoTable />
    </>
  );
}

export default Todo;
