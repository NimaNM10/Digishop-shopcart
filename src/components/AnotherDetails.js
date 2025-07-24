import React, { useContext } from "react";
import { ModalContext } from "../context/modalContext";

const AnotherComponent = (props) => {
  const { openDetailsModal } = useContext(ModalContext);

  const handleDelete = () => {
    console.log("Item deleted!");
  };

  const showConfirmationModal = () => {
    // openModal("آیا از حذف اطمینان دارید؟", handleDelete);
    openDetailsModal([props], handleDelete);
    console.log([props]);

  };

  return (
    <div>
      <button
        className="btn btn-violet text-white mx-1 px-4 text-nowrap"
        onClick={showConfirmationModal}
      >
        {props.msg}
      </button>
    </div>
  );
};

export default AnotherComponent;
