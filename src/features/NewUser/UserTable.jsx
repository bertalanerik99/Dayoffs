import Table from "../../ui/Table";
import { useAllUser } from "./useAllUser";
import UserRow from "./UserRow";
import Spinner from "../../ui/Spinner";
function UserTable() {
  const { users, isLoading } = useAllUser();
  if (isLoading) {
    return <Spinner />;
  }

  return (
    <Table columns="3.5rem 1fr 1fr 1fr 2rem">
      <Table.Header>
        <div></div>
        <div>Full name</div>
        <div>Email addres</div>
        <div>Created at</div>
        <div></div>
      </Table.Header>
      <Table.Body
        data={users}
        render={(users) => <UserRow key={users.id} users={users} />}
      />
    </Table>
  );
}

export default UserTable;
