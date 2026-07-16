import React, { useState } from "react";
import PageChiffa from "./compasant/PageChiffa";
import MedicamentListe from "./compasant/medicamentliste";
import Ajoutmedoc from "./compasant/ajoutmedoc";
import Ajoutpara from "./compasant/ajouterpara";
import ParaListe from "./compasant/paraliste";

function App() {
  const [showPageChiffa, setShowPageChiffa] = useState(false);
  const [showMedicamentListe, setShowMedicamentListe] = useState(false);
  const [showAjoutmedoc, setShowAjoutmedoc] = useState(false);
  const [showAjoutpara, setShowAjoutpara] = useState(false);
  const [showParaListe, setShowParaListe] = useState(false);

  // Fonction pour fermer toutes les pages
  const resetPages = () => {
    setShowPageChiffa(false);
    setShowMedicamentListe(false);
    setShowAjoutmedoc(false);
    setShowAjoutpara(false);
    setShowParaListe(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav
        style={{
          height: "60px",
          width: "100%",
          backgroundColor: "#1e293b",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          fontSize: "16px",
          fontWeight: "bold",
          gap: "10px",
        }}
      >

        <button
          onClick={() => {
            resetPages();
            setShowPageChiffa(true);
          }}
          style={buttonStyle}
        >
          Carte Chiffa
        </button>


        <button
          onClick={() => {
            resetPages();
            setShowMedicamentListe(true);
          }}
          style={buttonStyle}
        >
          Liste des Médocs
        </button>


        <button
          onClick={() => {
            resetPages();
            setShowParaListe(true);
          }}
          style={buttonStyle}
        >
          Liste des produits para
        </button>


        <button
          onClick={() => {
            resetPages();
            setShowAjoutmedoc(true);
          }}
          style={buttonStyle}
        >
          Ajouter médicament
        </button>


        <button
          onClick={() => {
            resetPages();
            setShowAjoutpara(true);
          }}
          style={buttonStyle}
        >
          Ajouter produit para
        </button>

      </nav>


      {/* Contenu principal */}
      <div
        style={{
          padding: "20px",
          minHeight: "calc(100vh - 60px)",
        }}
      >

        {showPageChiffa && <PageChiffa />}

        {showMedicamentListe && <MedicamentListe />}

        {showParaListe && <ParaListe />}

        {showAjoutmedoc && <Ajoutmedoc />}

        {showAjoutpara && <Ajoutpara />}

      </div>

    </>
  );
}


// Style commun des boutons
const buttonStyle = {
  padding: "8px 16px",
  backgroundColor: "#1a73e8",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "14px",
};


export default App;