// import { createContext } from "react";

// const ModalDeleteContext = createContext("disable");

// export {ModalDeleteContext};

import React, { createContext, useState, useEffect } from "react";
import useApiHandler from "../../src/Pages/NewUser/NewUser";
import ApiDeleting from "../components/DeleteData";

// Create the context
export const ModalContext = createContext();

// Create a provider component

export const ModalProvider = ({ children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [onConfirm, setOnConfirm] = useState(null);
  // const [onConfirm, setOnConfirm] = useState(null);

  // functions of DetailsModal & AnotherDetails

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsContent, setDetailsContent] = useState(null);

  // functions of UpdateModal & AnotherUpdate

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updateContent, setUpdateContent] = useState(null);
  const [onUpdate, setOnUpdate] = useState(null);
  const [updatedData, setUpdatedData] = useState("");

  // Call useApiHandler at the top level
  const { apiData, getInstruments } = useApiHandler('products');

  useEffect(() => {
    console.log("API updated");
    console.log("API updated");
    console.log("API updated");
  }, [apiData]);

  // Update updatedData whenever apiData changes
  useEffect(() => {
    if (apiData) {
      setUpdatedData(apiData);
      console.log(apiData);
      console.log(updatedData);
    }
  }, [apiData]);

  const openModal = (content, onConfirmCallback) => {
    setModalContent(content);
    setOnConfirm(() => onConfirmCallback);
    console.log("onConfirmCallback");
    console.log(onConfirmCallback);

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
    setOnConfirm(null);
  };

  const handleConfirm = (value) => {
    console.log("confirm clicked");

    if (onConfirm) {
      onConfirm();
      getInstruments();
      // ApiDeleting(value);
    }
    closeModal();
  };

  // functions of DetailsModal & AnotherDetails

  const openDetailsModal = (content, onConfirmCallback) => {
    console.log("base modal taken ");
    console.log(content);

    // setOnConfirm(() => onConfirmCallback);
    setDetailsContent(content);
    setIsDetailsModalOpen(true);
  };

  const closeDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setDetailsContent(null);
    // setOnConfirm(null);
    setIsUpdateModalOpen(false);
    setUpdateContent(null);
  };

  // functions of UpdateModal & AnotherUpdate

  const openUpdateModal = (content, onConfirmCallback) => {
    setUpdateContent(content);
    setOnUpdate(() => onConfirmCallback);
    setIsUpdateModalOpen(true);
  };

  const closeUpdateModal = () => {
    setUpdateContent(null);
    setOnUpdate(null);
    setIsUpdateModalOpen(false);
  };

  const handleUpdate = (v, n) => {
    console.log("up!");
    console.log(v);
    console.log(n);

    if (onUpdate) {
      console.log("ya");

      onUpdate();
      setUpdatedData(apiData);
      console.log(apiData);
      getInstruments();
    }
    closeUpdateModal();
  };

  return (
    <ModalContext.Provider
      value={{
        isModalOpen,
        isDetailsModalOpen,
        isUpdateModalOpen,
        openModal,
        openDetailsModal,
        closeDetailsModal,
        closeModal,
        handleConfirm,
        handleUpdate,
        modalContent,
        detailsContent,
        updateContent,
        openUpdateModal,
        closeUpdateModal,
        updatedData,
        setUpdatedData,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};
