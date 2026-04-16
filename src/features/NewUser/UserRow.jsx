import Button from "../../ui/Button";
import ConfirmDelete from "../../ui/ConfirmDelete";
import PopUpModal from "../../ui/PopUpModal";
import Table from "../../ui/Table";
import { getDate, getMonth, getYear } from "date-fns";
import { TiUserDelete } from "react-icons/ti";

function UserRow({ users: { Name, Email, created_at } }) {
  const year = getYear(created_at);
  const month = String(getMonth(created_at) + 1).padStart(2, "0");
  const day = String(getDate(created_at)).padStart(2, "0");
  return (
    <Table.Row>
      <span>
        <img src="default-user.jpg" alt="" height="40" width="40" />
      </span>
      <span>{Name}</span>
      <span>{Email}</span>
      <span>{`${year}.${month}.${day}`}</span>
      <PopUpModal>
        <PopUpModal.Open opens="deleteuser">
          <Button size="small" variation="danger">
            <TiUserDelete />
          </Button>
        </PopUpModal.Open>
        <PopUpModal.Window name="deleteuser">
          <ConfirmDelete resourceName="user" />
        </PopUpModal.Window>
      </PopUpModal>
    </Table.Row>
  );
}

export default UserRow;
