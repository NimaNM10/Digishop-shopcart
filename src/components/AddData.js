import { useEffect, useState, useContext } from "react";
import { ModalContext } from "../context/modalContext";
import useApiHandler from "../Pages/NewUser/NewUser";
import { supabase } from "../utils/supabaseClient"; // adjust the path as needed

function ApiAdding(props) {
  const { handleUpdate, setUpdatedData } = useContext(ModalContext);
  const { getInstruments } = useApiHandler("products");

  const {
    name,
    category,
    price,
    img,
    popularity,
    sales,
    colors,
    in_stock,
    onSuccess, // onSuccess callback from AddProduct
  } = props;

  const { supabaseUrl, supabaseKey } = supabase;

  async function putInstruments() {
    console.log("ApiInserting");

    const { data, error } = await supabase
      .from("products")
      .insert([
        {
          name,
          category: "",
          price,
          in_stock,
          img,
          popularity,
          sales,
          colors,
        },
      ])
      .select();

    if (error) {
      console.error("Error adding data:", error);
    } else {
      console.log("Data added successfully:", data);
      setUpdatedData(""); // Update context to trigger re-fetch
      getInstruments(); // Re-fetch data
      onSuccess(); // Call the onSuccess callback to clear the form
    }
    handleUpdate(); // Update modal state if needed
  }

  return (
    <div className="w-100 d-grid gap-2 d-md-flex justify-content-md-end">
      <button
        className="btn btn-outline-secondary text-white rounded-1 btn-violet px-2 me-md-2"
        type="button"
        onClick={putInstruments}
      >
        ثبت محصول
      </button>
    </div>
  );
}

export default ApiAdding;
