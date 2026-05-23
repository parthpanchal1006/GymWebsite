import React, { useEffect, useState } from "react";
import axios from "axios";

function Api() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.request({
          method: "GET",
          url: "https://exercisedb.p.rapidapi.com/status",
          headers: {
            "x-rapidapi-key": "9aa987c39fmshbdeb9888a0fadcbp119c1fjsnee9366eadb8b",
            "x-rapidapi-host": "exercisedb.p.rapidapi.com",
            "Content-Type": "application/json",
          },
        });

        console.log(response.data);
        setData(response.data);
      } catch (err) {
        console.error(err);
        setError("API Error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "50px" }}>
      <h2>Exercise API Data</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <pre style={{ background: "#222", color: "#fff", padding: "15px" }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default Api;