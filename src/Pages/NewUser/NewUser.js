import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { supabase } from "../../utils/supabaseClient";

const { supabaseUrl, supabaseKey } = supabase;

function useApiHandler(tableName) {
  const [apiData, setApiData] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Track loading state
  // console.log("tableName");
  // console.log(tableName);

  useEffect(() => {
    getInstruments();
  }, []);

  async function getInstruments() {
    try {
      const { data: products, error } = await supabase
        .from(tableName)
        .select("*")
        .order("id", { ascending: true });

      if (error) {
        console.error("Error fetching data:", error);
      } else {
        console.log("Data fetched successfully:", products);
        setApiData(products); // Update apiData
      }
    } catch (error) {
      console.error("Error in getInstruments:", error);
    } finally {
      setIsLoading(false); // Set loading to false
    }
  }

  return { apiData, isLoading, getInstruments };
}

export default useApiHandler;
