import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Classe = () => {
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({ nomClasse: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  // 🔹 Récupérer toutes les classes
  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${API_URL}/classes`);
      setClasses(res.data);
    } catch (err) {
      console.error("Erreur fetchClasses:", err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // 🔹 Ajouter ou modifier une classe
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nomClasse.trim()) return alert("Le nom de la classe est requis !");
    try {
      if (editMode) {
        await axios.put(`${API_URL}/classes/${editId}`, form);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/classes`, form);
      }
      setForm({ nomClasse: "" });
      fetchClasses();
    } catch (err) {
      console.error("Erreur handleSubmit:", err.response?.data || err.message);
    }
  };

  // 🔹 Préparer la modification
  const handleEdit = (c) => {
    setForm({ nomClasse: c.nomClasse });
    setEditMode(true);
    setEditId(c.nomClasse);
  };

  // 🔹 Supprimer une classe
  const handleDelete = async (nomClasse) => {
    if (!window.confirm("Supprimer cette classe ?")) return;
    try {
      await axios.delete(`${API_URL}/classes/${nomClasse}`);
      fetchClasses();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Classes</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Nom de la Classe</label>
          <input
            type="text"
            className="form-control"
            value={form.nomClasse}
            onChange={(e) => setForm({ nomClasse: e.target.value })}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          {editMode ? "Modifier" : "Ajouter"}
        </button>
        {editMode && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditMode(false);
              setEditId("");
              setForm({ nomClasse: "" });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nom Classe</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.nomClasse}>
              <td>{c.nomClasse}</td>
              <td>
                <button className="btn btn-warning me-2 btn-sm" onClick={() => handleEdit(c)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.nomClasse)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {classes.length === 0 && (
            <tr>
              <td colSpan="2" className="text-center">Aucune classe trouvée</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Classe;
