import React, { useContext } from "react";
import { ModalContext } from "../context/modalContext";

const AnotherComponent = (props) => {
  const { openModal } = useContext(ModalContext);

  const handleDelete = () => {
    console.log("Item deleted!");
  };

  const showConfirmationModal = () => {
    // openModal("آیا از حذف اطمینان دارید؟", handleDelete);
    console.log('props');
    console.log(props);

    openModal([props], handleDelete);
  };

  return (
    <div>
      <button className="btn btn-violet text-white mx-1 px-4" onClick={showConfirmationModal}>
        {props.msg}
      </button>
    </div>
  );
};

export default AnotherComponent;
