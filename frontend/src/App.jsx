import React from "react";

import PageTwo from "./compasant/PageTwo";
import PageOne from "./compasant/PageOne";

function App() {
  return (
    <div
      style={{
        display: "flex",       // layout horizontal
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        boxSizing: "border-box",
      }}
    >
      {/* Page One - 70% */}
      <div
        style={{
          flex: 6,                      // 70%
          borderRight: "1px solid #ccc",
          overflowY: "auto",            // scroll uniquement si nécessaire
          height: "100vh",              // pour que le scroll fonctionne
        }}
      >
        <h2 style={{ padding: "10px", textAlign: "center" }}>liste des cartes</h2>
        <PageOne />
      </div>

      {/* Page Two - 30% */}
      <div
        style={{
          flex: 4,                      // 30%
          overflowY: "hidden",          // aucun scroll
          height: "100vh",              // occupe toute la hauteur
        }}
      >
        <h2 style={{ padding: "10px", textAlign: "center" }}>numero d'assurance</h2>
        <PageTwo />
      </div>
    </div>
  );
}

export default App;
