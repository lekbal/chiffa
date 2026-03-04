import React, { useEffect, useState } from "react";
import axios from "axios";

function PageOne() {
  const [cartes, setCartes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCartes = async () => {
      try {
        const res = await axios.get("http://localhost:3000/carte/");
        const cartesArray = Array.isArray(res.data[0]) ? res.data[0] : res.data;
        setCartes(cartesArray);
      } catch (err) {
        console.error("Error fetching cartes:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCartes();
  }, []);

  if (loading)
    return (
      <div style={{ textAlign: "center", paddingTop: "50px", color: "#555" }}>
        Loading cartes chiffa ...
      </div>
    );

  if (error)
    return (
      <div style={{ textAlign: "center", paddingTop: "50px", color: "red" }}>
        Error fetching data
      </div>
    );

  return (
    <div
      style={{
        maxHeight: "100%",             // use full container height
        overflowY: "auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",          // center the cards horizontally
        gap: "10px",
        backgroundColor: "#f0f4f8",    // light bluish background
        borderRadius: "8px",
      }}
    >
      {cartes.length > 0 ? (
        cartes.map((carte) => (
          <div
            key={carte._id}
            style={{
              width: "90%",              // cards slightly smaller than container
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#ffffff", // card color
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)", // subtle shadow
              textAlign: "center",
              color: "#333",
              
            }}
          >
            <h4 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#1a73e8" }}>
              {carte.numass}
            </h4>
            <p style={{ margin: 0, fontSize: "14px", color: carte.etat ? "green" : "red" }}>
              État: {carte.etat ? "dans la pharmacie" : "pas dans la pharmacie"}
            </p>
          </div>
        ))
      ) : (
        <div style={{ color: "#555", fontSize: "14px" }}>Aucune carte disponible</div>
      )}
    </div>
  );
}

export default PageOne;
