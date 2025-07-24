import { useContext } from "react";
import { createClient } from "@supabase/supabase-js";
import { ModalContext } from "../context/modalContext";

export default function ApiDeleting(props, tableType) {
  const supabaseUrl = "https://htnfopsjnefqgwhezevb.supabase.co";
  const supabaseKey =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0bmZvcHNqbmVmcWd3aGV6ZXZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3MjUwMTYsImV4cCI6MjA1NzMwMTAxNn0.VD_xjC15sapvIroHuxKcA-VtPERwDGekZiKkKeHj14o";
  const supabase = createClient(supabaseUrl, supabaseKey);
  console.log("ApiDeleting");
  console.log(props);
  console.log(props.id);
  console.log(tableType);

  // const { setUpdatedData } = useContext(ModalContext);

  async function deleteProduct() {
    console.log("deleteProduct");
    console.log(props);

    const { error, data } = await supabase
      .from(tableType)
      .delete()
      .eq("id", props.id);

    if (error) {
      console.error("Error adding data:", error);
    } else {
      console.log("Data added successfully:", data);
      // setUpdatedData(""); // Update context to trigger re-fetch
      // getInstruments(); // Re-fetch data
      // onSuccess(); // Call the onSuccess callback to clear the form
    }
    // handleUpdate(); // Update modal state if needed
  }

  return deleteProduct();
  //   return (
  //     // <button
  //     //   className="btn btn-outline-secondary text-white rounded-1 btn-violet px-2 me-md-2"
  //     //   onClick={deleteProduct}
  //     // >
  //     //   حذف محصول
  //     // </button>
  //   );
  // }

  // return { deleteProduct };
}
