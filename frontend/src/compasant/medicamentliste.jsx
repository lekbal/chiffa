import React, { useEffect, useState } from "react";
import axios from "axios";

function MedicamentListe() {
  const [produits, setCartes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchemedoc = async () => {
      try {
        const res = await axios.get("http://localhost:3000/produits/");
        const produitsarray = Array.isArray(res.data[0]) ? res.data[0] : res.data;
        setCartes(produitsarray);
      } catch (err) {
        console.error("Error fetching medoc:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchemedoc();
  }, []);

  const handleCommander = (produit) => {
    console.log("Commander:", produit);
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", paddingTop: "50px", color: "#555" }}>
        Loading liste des medicaments manquants ...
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
        maxHeight: "100%",
        overflowY: "auto",
        padding: "20px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "20px",
        
        borderRadius: "8px",
      }}
    >
      {produits.length > 0 ? (
        produits.map((produit) => (
          <div
            key={produit.nom}
            style={{
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#ffffff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              textAlign: "center",
              color: "#333",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h4 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#1a73e8" }}>
              {produit.nom}
            </h4>

            <h4 style={{ margin: "5px 0", fontSize: "14px" }}>
              Quantité restante : {produit.quan_res}
            </h4>

            <h4 style={{ margin: "5px 0", fontSize: "14px" }}>
              Quantité besoin : {produit.quant_besion}
            </h4>

            <p
              style={{
                margin: "5px 0",
                fontSize: "14px",
                color: produit.etat ? "red" : "green",
              }}
            >
              État: {produit.etat ? "commandé ✅" : "pas encore ❌"}
            </p>

            <h4 style={{ margin: "5px 0", fontSize: "14px" }}>
              Chez : {produit.chez}
            </h4>

            <h4 style={{ margin: "5px 0", fontSize: "14px" }}>
              Quantité demandée : {produit.quant_dem}
            </h4>

            <h4 style={{ margin: "5px 0", fontSize: "14px" }}>
              Note : {produit.note}
            </h4>

            <button
              onClick={() => handleCommander(produit)}
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                backgroundColor: "#1a73e8",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Commander
            </button>
          </div>
        ))
      ) : (
        <div style={{ color: "#555", fontSize: "14px" }}>
          Aucune carte disponible
        </div>
      )}
    </div>
  );
}

export default MedicamentListe;