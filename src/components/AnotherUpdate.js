import React, { useContext } from "react";
import { ModalContext } from "../context/modalContext";

const AnotherUpdate = (props) => {
  const { openUpdateModal } = useContext(ModalContext);


  // console.log(props);


  const handleDelete = () => {
    console.log("Item deleted!");
  };

  const showConfirmationModal = () => {
    // openModal("آیا از حذف اطمینان دارید؟", handleDelete);
    console.log('sdw');
    console.log(props.id);

    openUpdateModal([props], handleDelete);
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

export default AnotherUpdate;
