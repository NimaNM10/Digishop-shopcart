import React, { useContext } from "react";
import ReactDOM from "react-dom";
import { ModalContext } from "../context/modalContext";

const AcceptModal = (props) => {
  const { isDetailsModalOpen, closeDetailsModal, detailsContent } =
    useContext(ModalContext);

  if (!isDetailsModalOpen) return null;

  // Use createPortal to render the modal outside the root DOM node
  if (detailsContent[0]) {
    console.log(detailsContent);

    // if (props.) {
    //   console.log(detailsContent);

    return ReactDOM.createPortal(
      <div
        className="modalCon bg-dark bg-opacity-50 w-100 h-100"
        onClick={closeDetailsModal}
      >
        <div
          class="bg-white p-3 text-center position-absolute top-50 start-50 translate-middle"
          onClick={(e) => e.stopPropagation()}
        >
          <table className="w-100">
            {detailsContent[0].comment ? (
              <tr>{detailsContent[0].comment}</tr>
            ) : (
              <>
                <tr className="">
                  {detailsContent[0].td1.map((value) => (
                    <td className="m-5 p-2">{value}</td>
                  ))}
                </tr>
                <tr>
                  {detailsContent[0].td2.map((value) => (
                    <>
                      <td>{value.name}</td>
                      <td>{value.category}</td>
                      <td>{value.in_stock == "true" ? "موجود" : "ناموجود"}</td>
                    </>
                  ))}
                </tr>
              </>
            )}
          </table>
        </div>
      </div>,
      document.getElementById("modals-parent") // Render in the portal root
    );
  }
};

export default AcceptModal;
