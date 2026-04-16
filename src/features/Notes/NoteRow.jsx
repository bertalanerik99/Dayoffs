import Button from "../../ui/Button";
import ConfirmDelete from "../../ui/ConfirmDelete";
import PopUpModal from "../../ui/PopUpModal";
import Table from "../../ui/Table";
import { MdDelete } from "react-icons/md";
import { DateFormater, getTodaysDate } from "../../utils/dateHelpers";
import { useDeleteNote } from "./useDeleteNote";
import { data } from "autoprefixer";
import { useContext } from "react";
import { CalendarContext } from "../../pages/HomePage";

function NoteRow({ data: { id, Date, Message } }) {
  const { year, month } = useContext(CalendarContext);
  const { deleteNote, isDeletingNote } = useDeleteNote({ year, month });

  return (
    <Table.Row>
      <span>{DateFormater(Date)}</span>
      <span>
        {Message.length < 25 ? Message : Message.slice(0, 25) + "..."}
      </span>
      <span>
        <PopUpModal>
          <PopUpModal.Open opens="delete">
            <Button size="small" variation="danger">
              <MdDelete />
            </Button>
          </PopUpModal.Open>
          <PopUpModal.Window name="delete">
            <ConfirmDelete
              resourceName="task"
              onConfirm={() => deleteNote(id)}
              disabled={isDeletingNote}
            />
          </PopUpModal.Window>
        </PopUpModal>
      </span>
    </Table.Row>
  );
}

export default NoteRow;
