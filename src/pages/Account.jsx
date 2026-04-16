import Row from "../ui/Row";
import Heading from "../ui/Heading";
import UserDataForm from "../ui/userDataForm";
import UpdatePasswordForm from "../features/authentication/UpdatePasswordForm";
import UpdateRemainderForm from "../features/authentication/UpdateRemainderForm";
import { useGetRemainder } from "../features/authentication/useGetRemainder";
import { useUser } from "../features/authentication/useUser";
import Spinner from "../ui/Spinner";

function Account() {
  const { user } = useUser();
  const { data, isLoading } = useGetRemainder({ UID: user.id });
  if (isLoading) {
    return <Spinner></Spinner>;
  }

  return (
    <>
      <Heading as="h1">Update your profile infos</Heading>
      <Heading as="h2">Update your user data </Heading>
      <Row>
        <UserDataForm />
      </Row>
      <Heading as="h2">Change password</Heading>
      <Row>
        <UpdatePasswordForm />
      </Row>
      <Heading as="h2">Change remainder</Heading>
      <Row>
        <UpdateRemainderForm remainder={data[0].Remainder} />
      </Row>
    </>
  );
}

export default Account;
