import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client outside the hook to avoid re-creating it on every render
const supabaseUrl = "https://htnfopsjnefqgwhezevb.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh0bmZvcHNqbmVmcWd3aGV6ZXZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE3MjUwMTYsImV4cCI6MjA1NzMwMTAxNn0.VD_xjC15sapvIroHuxKcA-VtPERwDGekZiKkKeHj14o";
const supabase = createClient(supabaseUrl, supabaseKey);

function useApiHandler(tableName) {
  const [apiData, setApiData] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Track loading state
  console.log("tableName");
  console.log(tableName);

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
