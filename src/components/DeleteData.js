import { useContext } from "react";
import { supabase } from "../utils/supabaseClient";

export default function ApiDeleting(props, tableType) {
  console.log("ApiDeleting");

  // const { setUpdatedData } = useContext(ModalContext);

  async function deleteProduct() {
    const { supabaseUrl, supabaseKey } = supabase;
    console.log("ApiDeleting");

    // const { setUpdatedData } = useContext(ModalContext);

    console.log("deleteProduct");
    console.log(props);

    const { error, data } = await supabase
      .from(tableType)
      .delete()
      .eq("id", props.id);

    if (error) {
      console.error("Error removing data:", error);
    } else {
      console.log("Data removed successfully:", data);
    }
  }

  return deleteProduct();
}
