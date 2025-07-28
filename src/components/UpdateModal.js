import React, { useContext, useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import { ModalContext } from "../context/modalContext";
import ApiInserting from "./updateData";

const UpdateModal = (props) => {
  const { isUpdateModalOpen, closeDetailsModal, updateContent } =
    useContext(ModalContext);
  console.log("UpdateModal props:", props);
  console.log("updateContent:", updateContent);

  // Use a single state object for all input fields
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    in_stock: "",
    img: "",
    popularity: "",
    sales: "",
    colors: "",
  });

  // Track whether default values have been set
  const isDefaultSet = useRef(false);

  // Mapping object for Persian placeholders
  const persianPlaceholders = {
    name: "نام محصول",
    price: "قیمت محصول",
    in_stock: "موجودی محصول",
    img: "آدرس عکس محصول",
    popularity: "میزان محبوبیت محصول",
    sales: "میزان فروش محصول",
    colors: "تعداد رنگ بندی محصول",
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Function to set default values for all fields at once
  const setDefaultValues = () => {
    if (!isDefaultSet.current && updateContent[0]?.td2[0]) {
      const defaultValues = {};
      Object.keys(formData).forEach((field) => {
        if (formData[field] === "") {
          defaultValues[field] = updateContent[0].td2[0][field];
        }
      });

      if (Object.keys(defaultValues).length > 0) {
        setFormData((prev) => ({ ...prev, ...defaultValues }));
        console.log("Default values set for all fields:", defaultValues);
        isDefaultSet.current = true; // Mark default values as set
      }
    }
  };

  // Handle input click to trigger setting default values
  const handleInputClick = () => {
    setDefaultValues();
  };

  // Reset form data when the modal is closed
  useEffect(() => {
    if (!isUpdateModalOpen) {
      setFormData({
        name: "",
        price: "",
        in_stock: "",
        img: "",
        popularity: "",
        sales: "",
        colors: "",
      });
      isDefaultSet.current = false; // Reset the flag for the next open
      console.log("Form data reset");
    }
  }, [isUpdateModalOpen]);

  // Close modal if not open
  if (!isUpdateModalOpen) return null;

  // Render modal content
  if (updateContent[0]) {
    return ReactDOM.createPortal(
      <div
        className="modalCon bg-dark bg-opacity-50 w-100 h-100"
        onClick={closeDetailsModal}
      >
        <div
          className="bg-white p-3 text-center position-absolute top-50 start-50 translate-middle"
          onClick={(e) => e.stopPropagation()}
        >
          <p>{updateContent[0].msg}</p>
          <div className="card p-3 d-flex flex-column w-100">
            {Object.entries(formData).map(([key, value]) => (
              <input
                key={key}
                type="text"
                name={key}
                placeholder={persianPlaceholders[key]} // Use Persian placeholder
                className="form-control p-0 px-2 w-100 fs-6 inputProduct"
                value={value}
                onChange={handleInputChange}
                onClick={handleInputClick} // Trigger setting default values on click
              />
            ))}
          </div>

          <ApiInserting
            msg1={"ثبت اطلاعات"}
            {...updateContent[0]}
            keys={updateContent[0].id}
            col="name"
            {...formData} // Pass all form data as props
          />
        </div>
      </div>,
      document.getElementById("modals-parent") // Render in the portal root
    );
  }

  return null;
};

export default React.memo(UpdateModal); // Prevent unnecessary re-renders
