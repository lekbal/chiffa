import React from 'react'
import PageOne from'./PageOne'
import PageTwo from "./PageTwo";

function PageChiffa() {
  return (
    <div>

            {/* Layout existant (aucun changement) */}
      <div
        style={{
          display: "flex",
          width: "100vw",
          height: "calc(100vh - 60px)", // on enlève la hauteur de la navbar
          margin: 0,
          padding: 0,
          boxSizing: "border-box",
        }}
      >
        {/* Page One - 70% */}
        <div
          style={{
            flex: 6,
            borderRight: "1px solid #ccc",
            overflowY: "auto",
            height: "100%",
          }}
        >
          <h2 style={{ padding: "10px", textAlign: "center" }}>
            liste des cartes
          </h2>
          <PageOne />
        </div>

        {/* Page Two - 30% */}
        <div
          style={{
            flex: 4,
            overflowY: "hidden",
            height: "100%",
          }}
        >
          <h2 style={{ padding: "10px", textAlign: "center" }}>
            numero d'assurance
          </h2>
          <PageTwo />
        </div>
      </div>

    </div>
  )
}

export default PageChiffa