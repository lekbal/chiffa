import React, { useEffect, useState } from "react";
import axios from "axios";

function ParaListe() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduits = async () => {
      try {
        const res = await axios.get("http://localhost:3000/produits/");

        const produitsArray = Array.isArray(res.data[0])
          ? res.data[0]
          : res.data;

        // Afficher seulement les produits para (type false)
        const produitsPara = produitsArray.filter(
          (produit) => produit.type === false
        );

        setProduits(produitsPara);

      } catch (err) {
        console.error("Erreur récupération produits :", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduits();
  }, []);


  if (loading) {
    return (
      <div style={{ textAlign: "center", paddingTop: "50px", color: "#555" }}>
        Chargement de la liste des produits para...
      </div>
    );
  }


  if (error) {
    return (
      <div style={{ textAlign: "center", paddingTop: "50px", color: "red" }}>
        Erreur lors du chargement des données
      </div>
    );
  }


  return (
    <div
      style={{
        padding: "20px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "20px",
      }}
    >

      {produits.length > 0 ? (

        produits.map((produit) => (

          <div
            key={produit._id}
            style={{
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >

            <h4 style={{ color: "#1a73e8" }}>
              {produit.nom}
            </h4>


            <p>
              Quantité restante : {produit.quan_res}
            </p>


            <p>
              Quantité besoin : {produit.quant_besion}
            </p>


            <p
              style={{
                color: produit.etat ? "red" : "green",
              }}
            >
              État : {produit.etat ? "commandé ✅" : "pas encore ❌"}
            </p>


            <p>
              Chez : {produit.chez}
            </p>


            <p>
              Quantité demandée : {produit.quant_dem}
            </p>


            <p>
              Note : {produit.note}
            </p>


            {!produit.etat && (
              <button
                onClick={() => console.log("Commander :", produit)}
                style={{
                  marginTop: "10px",
                  padding: "8px 16px",
                  backgroundColor: "#1a73e8",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Commander
              </button>
            )}

          </div>

        ))

      ) : (

        <div style={{ color: "#555" }}>
          Aucun produit para disponible
        </div>

      )}

    </div>
  );
}

export default ParaListe;