import React, { useContext, useEffect, useState } from "react";
import useApiHandler from "../NewUser/NewUser";
import { ModalContext } from "../../context/modalContext";
import AddProductView from "../../components/AddProductView";

export default function UserList() {
  const { updatedData } = useContext(ModalContext);
  const { apiData, isLoading, getInstruments } = useApiHandler("users");

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    in_stock: "",
    img: "",
    popularity: "",
    sales: "",
    colors: "",
  });

  // Re-fetch data when updatedData changes
  useEffect(() => {
    getInstruments();
  }, [updatedData]);

  // Function to clear form data
  const clearFormData = () => {
    setFormData({
      name: "",
      price: "",
      in_stock: "",
      img: "",
      popularity: "",
      sales: "",
      colors: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <AddProductView
      isLoading={isLoading}
      apiData={apiData}
      formData={formData}
      onInputChange={handleInputChange}
      onClearForm={clearFormData}
      addLayout={false}
      headerTr={["نام و نام خانوادگی", "یوزرنیم", "رمزعبور", "شماره تماس", "ایمیل" , '']}
    />
  );
}
