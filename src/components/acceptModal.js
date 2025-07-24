import React, { useContext } from "react";
import ReactDOM from "react-dom";
import { ModalContext } from "../context/modalContext";
import ApiDeleting from "./DeleteData";

const AcceptModal = (props) => {
  const { isModalOpen, closeModal, handleConfirm, modalContent } =
    useContext(ModalContext);

  console.log(props);
  console.log(props.id);

  const clickHandler = (value) => {
    console.log("yes clicked");
    console.log(props);
    console.log(modalContent);
    console.log(modalContent[0]);

    ApiDeleting(modalContent[0] , modalContent[0].comment);
    handleConfirm();
    closeModal;
  };

  if (!isModalOpen) return null;

  if (modalContent[0]) {
    return ReactDOM.createPortal(
      <div
        className="modalCon bg-dark bg-opacity-50 w-100 h-100"
        onClick={closeModal}
      >
        <div
          class="w-25 bg-white p-3 text-center position-absolute top-50 start-50 translate-middle"
          onClick={(e) => e.stopPropagation()}
        >
          <p>{modalContent[0].msg}</p>
          <button
            type="submit"
            class="btn btn-violet m-3 "
            onClick={(props) => clickHandler(props)}
          >
            بله
          </button>
          <button class="btn btn-white m-3" onClick={closeModal}>
            خیر
          </button>
        </div>
      </div>,
      document.getElementById("modals-parent") // Render in the portal root
    );
  }
};

export default AcceptModal;
