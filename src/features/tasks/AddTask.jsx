import Button from "../../ui/Button";
import PopUpModal from "../../ui/PopUpModal";
import CreateTasks from "./CreateTasks";

function AddTask() {
  return (
    <div>
      <PopUpModal>
        <PopUpModal.Open opens="addd-task">
          <Button>Create a new task for somebody</Button>
        </PopUpModal.Open>
        <PopUpModal.Window name="addd-task" title="Creating Task">
          <CreateTasks></CreateTasks>
        </PopUpModal.Window>
      </PopUpModal>
    </div>
  );
}

// function AddTask() {
//   const [isOpenMNodal, setIsOpenModal] = useState(false);
//   return (
//     <div>
//       <Button onClick={() => setIsOpenModal((show) => !show)}>
//         Create a new Task
//       </Button>
//       {isOpenMNodal && (
//         <PopUpModal onClose={() => setIsOpenModal(false)}>
//           <CreateTasks onCloseModal={() => setIsOpenModal(false)} />
//         </PopUpModal>
//       )}
//     </div>
//   );
// }

export default AddTask;
