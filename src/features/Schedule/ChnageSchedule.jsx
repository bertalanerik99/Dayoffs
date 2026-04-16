import { useState } from "react";
import Modal from "../../ui/Modal";

function ChnageSchedule() {
  const [showMmodal, setShowModal] = useState(false);
  return (
    <div>
      <button onClick={(show) => setShowModal(!show)}>X</button>
      {showMmodal && <Modal />}
    </div>
  );
}

export default ChnageSchedule;
