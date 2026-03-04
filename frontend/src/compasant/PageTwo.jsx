import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function PageTwo() {
  const [numass, setNumass] = useState("");

  const handleClick1 = async () => {
    if (!numass || numass.length != 10) {
      toast.error("Veuillez controller le numero d'assurance !");
      return;
    }

    try {
      


      const response = await axios.post("http://localhost:3000/carte/", { numass });
     
         if ( toast.success("Carte ajoutée !")) {
            // Rafraîchit la page
           window.location.reload();

          }
    } catch (error) {
      console.error("Erreur API 1 :", error);
      toast.error("carte deja inserer ? !")
    }
  };
   const handleClick3 = async () => {
    if (!numass || numass.length != 10) {
      toast.error("Veuillez controller le numero d'assurance !");
      return;
    }

    try {
         const res = await axios.get("http://localhost:3000/carte/search", { params: { numass } });
      const carte=res.data;
      
  alert(`${carte.numass} : ${carte.etat ? "dans la pharmacie" : "pas dans la pharmacie"}`);

          if (toast.success("reasrche faite avec success !")) {
            // Rafraîchit la page
           window.location.reload();

          } 
    } catch (error) {
      console.error("Erreur API 1 :", error);
      toast.error("Erreur lors de l'appel API 1 !");
    }
  };

  const handleClick2 = async () => {
     if (!numass || numass.length != 10) {
      toast.error("Veuillez controller le numero d'assurance !");
      return;
    }

    try {
      const res = await axios.get("http://localhost:3000/carte/search", { params: { numass } });
      const carte = res.data;

      if (!carte) {
        toast.error("Carte introuvable !");
        return;
      }

      await axios.put(`http://localhost:3000/carte/update/${carte._id}`, {
        numass,
        etat: !carte.etat,
      });

      setNumass(carte.numass);
      
      if (toast.success("Carte mise à jour !")) {
           window.location.reload();      }
    } catch (error) {
      console.error("Erreur API 2 :", error);
      toast.error("Erreur lors de l'appel API 2 !");
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',       // horizontal centering
        justifyContent: 'center',   // vertical centering
        height: '100%',
        gap: '20px',
        backgroundColor: '#f7f9fc',
        padding: '20px',
        borderRadius: '8px',
      }}
    >
      <input
        type="text"
        value={numass}
        onChange={(e) => setNumass(e.target.value)}
        placeholder="Entrez un numéro"
        style={{
          padding: '15px 20px',       // bigger input
          width: '70%',                // wide input
          maxWidth: '400px',           // max size
          borderRadius: '10px',        // rounded
          border: '1px solid #ccc',
          fontSize: '18px',            // larger text
          outline: 'none',
          textAlign: 'center',         // text centered inside input
        }}
      />

      <div style={{ display: 'flex', gap: '15px' }}>
        <button
          onClick={handleClick1}
          style={{
            padding: '12px 25px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#1a73e8',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.3s',
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#155ab6')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#1a73e8')}
        >
          Ajouter Carte
        </button>

        <button
          onClick={handleClick2}
          style={{
            padding: '12px 25px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#34a853',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.3s',
          }}
          
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#2c8c45')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#34a853')}
        >
          Mettre à jour Carte
        </button>
        <button
          onClick={handleClick3}
          style={{
            padding: '12px 25px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#34a853',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.3s',
          }}
          
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#2c8c45')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#34a853')}
        >
          searche
        </button>
      </div>
    </div>
  );
}

export default PageTwo;
