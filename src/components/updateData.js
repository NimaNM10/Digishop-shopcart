import { useEffect, useState, useContext } from "react";
import { createClient } from "@supabase/supabase-js";

import { ModalContext } from "../context/modalContext";

function ApiInserting(props) {

  const { handleUpdate, setUpdatedData } = useContext(ModalContext);
  // const [apiData, setApiData] = useState([]);

  const newValue = props;
  const { name, price, image_url, popularity, sales, colors, in_stock, keys } =
    newValue;
  console.log(newValue);

  const supabaseUrl = "https://htnfopsjnefqgwhezevb.supabase.co";
  const supabaseKey =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0bmZvcHNqbmVmcWd3aGV6ZXZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3MjUwMTYsImV4cCI6MjA1NzMwMTAxNn0.VD_xjC15sapvIroHuxKcA-VtPERwDGekZiKkKeHj14o";
  const supabase = createClient(supabaseUrl, supabaseKey);

  async function putInstruments() {
    console.log("ApiInserting");

    const { data, error } = await supabase
      .from("products")
      .update([
        {
          name: name,
          price: price,
          img: image_url,
          popularity: popularity,
          sales: sales,
          colors: colors,
          in_stock: in_stock,
        },
      ])
      // .update([ name, price, img, popularity, sales, colors, in_stock ])
      // .update({ other_column: "otherValue" })
      .eq("id", keys);
    // .select();

    if (error) {
      console.error("Error inserting data:", error);
    } else {
      console.log("Data inserted successfully:", data);
      // setApiData(data);
      setUpdatedData("");
      // getInstruments;
    }
    handleUpdate();
  }

  // console.log(apiData);

  return (
    <div>
      <button
        className="btn btn-violet text-white m-2 px-4"
        // onClick={putInstruments}
        onClick={() => putInstruments()}
      >
        {props.msg1}
      </button>
    </div>
  );
}

export default ApiInserting;
