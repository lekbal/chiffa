import React, { useState } from "react";
import PageChiffa from "./compasant/PageChiffa";

function App() {
  // State pour gérer l'affichage
  const [showPageChiffa, setShowPageChiffa] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav
        style={{
          height: "60px",
          backgroundColor: "#1e293b",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        <div>
          {/* Bouton qui active l'affichage */}
          <button onClick={() => setShowPageChiffa(true)}>
            carte Chiffa
          </button>
        </div>
      </nav>

      {/* Affichage conditionnel de PageChiffa */}
      {showPageChiffa && <PageChiffa />}
    </>
  );
}

export default App;