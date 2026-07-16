import React, { useState } from "react";
import axios from "axios";

function Ajoutpara() {
  const [formData, setFormData] = useState({
    nom: "",
    type: true,
    quan_res: 0,
    quant_besion: 0,
    etat: false,
    note: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:3000/produits/para", {
        nom: formData.nom,
        type: true,
        quan_res: Number(formData.quan_res),
        quant_besion: Number(formData.quant_besion),
        etat: false,
        note: formData.note,
      });

      setMessage("✅ Médicament ajouté avec succès");

      setFormData({
        nom: "",
        type: false,
        quan_res: 0,
        quant_besion: 0,
        etat: false,
        note: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur lors de l'ajout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
     
        <form onSubmit={handleSubmit} style={styles.form}>
          
          {/* Nom */}
          <label style={styles.label}>Nom médicament</label>
          <input
            name="nom"
            placeholder="Nom médicament"
            value={formData.nom}
            onChange={handleChange}
            style={styles.input}
          />

          {/* Quantité restante */}
          <label style={styles.label}>Quantité restante</label>
          <input
            type="number"
            name="quan_res"
            placeholder="Quantité restante"
            value={formData.quan_res}
            onChange={handleChange}
            style={styles.input}
          />

          {/* Quantité besoin */}
          <label style={styles.label}>Quantité besoin</label>
          <input
            type="number"
            name="quant_besion"
            placeholder="Quantité besoin"
            value={formData.quant_besion}
            onChange={handleChange}
            style={styles.input}
          />

          {/* Note */}
          <label style={styles.label}>Note</label>
          <textarea
            name="note"
            placeholder="Note"
            value={formData.note}
            onChange={handleChange}
            style={styles.textarea}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Ajout..." : "Ajouter"}
          </button>

          {message && <p style={styles.message}>{message}</p>}
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxHeight: "100%",
    overflowY: "auto",
    padding: "1 px",
    display: "flex",
    justifyContent: "center",
    backgroundColor: "#1AEF4C",
  },
  card: {
    width: "60%",
    maxWidth: "500px",
    padding: "1px",
    borderRadius: "4px",
    backgroundColor: "#1AEF4C",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "1px",
    color: "#1a73e8",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#302929",
    marginTop: "10px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "5px",
  },
  textarea: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "5px",
    minHeight: "80px",
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#1a73e8",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  message: {
    textAlign: "center",
    marginTop: "10px",
    fontSize: "14px",
    color: "#333",
  },
};

export default Ajoutpara;