import React, { useState } from "react";
import PageChiffa from "./compasant/PageChiffa";
import MedicamentListe from "./compasant/medicamentliste";

function App() {
  // State pour gérer l'affichage
  const [showPageChiffa, setShowPageChiffa] = useState(false);
  const [showMedicamentListe, setShowMedicamentListe] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav
        style={{
          height: "60px",
          width:"100%",
          backgroundColor: "#1e293b",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          fontSize: "20px",
          fontWeight: "bold",
          gap: "10px",
        }}
      >
        {/* Boutons de navigation */}
        <button
          onClick={() => { setShowPageChiffa(true); setShowMedicamentListe(false); }}
          style={{
            padding: "8px 16px",
            backgroundColor: "#1a73e8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Carte Chiffa
        </button>

        <button
          onClick={() => { setShowMedicamentListe(true); setShowPageChiffa(false); }}
          style={{
            padding: "8px 16px",
            backgroundColor: "#1a73e8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Liste des Médocs
        </button>
      </nav>

      {/* Conteneur principal */}
      <div style={{ padding: "20px", minHeight: "calc(100vh - 60px)" }}>
        {showPageChiffa && <PageChiffa />}
        {showMedicamentListe && <MedicamentListe />}
      </div>
    </>
  );
}

export default App;