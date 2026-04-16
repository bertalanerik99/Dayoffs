import SignupForm from "../features/NewUser/SignupForm";
import UserTable from "../features/NewUser/UserTable";
import Heading from "../ui/Heading";
function Users() {
  return (
    <>
      <Heading as="h1">Create a new user</Heading>
      <SignupForm />
      <Heading as="h2">Users of the system</Heading>
      <UserTable />
    </>
  );
}

export default Users;
