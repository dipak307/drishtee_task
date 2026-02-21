
import { useEffect, useState } from "react";
import { fallbackData } from "../data/populationFallback";

export default function usePopulationData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/data?drilldowns=Nation&measures=Population"
      );

      if (!res.ok) {
        throw new Error("API unavailable");
      }

      const json = await res.json();

      if (!json.data) {
        throw new Error("Invalid API response");
      }

      setData(json.data);
      setError(null);

    } catch (err) {
      console.warn("Using fallback data due to API failure");
      setData(fallbackData);   //// provided api not working so here i added this data
      setError(null); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error, retry: fetchData };
}



