import { useEffect, useState, useContext } from "react";
import { createClient } from "@supabase/supabase-js";
import { ModalContext } from "../context/modalContext";
import useApiHandler from "../Pages/NewUser/NewUser";

function ApiAdding(props) {
  const { handleUpdate, setUpdatedData } = useContext(ModalContext);
  const { getInstruments } = useApiHandler('products');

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

  const supabaseUrl = "https://htnfopsjnefqgwhezevb.supabase.co";
  const supabaseKey =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0bmZvcHNqbmVmcWd3aGV6ZXZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3MjUwMTYsImV4cCI6MjA1NzMwMTAxNn0.VD_xjC15sapvIroHuxKcA-VtPERwDGekZiKkKeHj14o";
  const supabase = createClient(supabaseUrl, supabaseKey);

  async function putInstruments() {
    console.log("ApiInserting");
    console.log(props);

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