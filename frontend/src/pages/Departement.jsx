import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Departement = () => {
  const [departements, setDepartements] = useState([]);
  const [form, setForm] = useState({ nomDepartement: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  // 🔹 Récupérer tous les départements
  const fetchDepartements = async () => {
    try {
      const res = await axios.get(`${API_URL}/departements`);
      setDepartements(res.data);
    } catch (err) {
      console.error("Erreur fetchDepartements:", err);
    }
  };

  useEffect(() => {
    fetchDepartements();
  }, []);

  // 🔹 Ajouter ou modifier un département
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nomDepartement.trim()) return alert("Le nom du département est requis !");
    try {
      if (editMode) {
        await axios.put(`${API_URL}/departements/${editId}`, form);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/departements`, form);
      }
      setForm({ nomDepartement: "" });
      fetchDepartements();
    } catch (err) {
      console.error("Erreur handleSubmit:", err.response?.data || err.message);
    }
  };

  // 🔹 Préparer la modification
  const handleEdit = (d) => {
    setForm({ nomDepartement: d.nomDepartement });
    setEditMode(true);
    setEditId(d.nomDepartement);
  };

  // 🔹 Supprimer un département
  const handleDelete = async (nomDepartement) => {
    if (!window.confirm("Supprimer ce département ?")) return;
    try {
      await axios.delete(`${API_URL}/departements/${nomDepartement}`);
      fetchDepartements();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Départements</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Nom du Département</label>
          <input
            type="text"
            className="form-control"
            value={form.nomDepartement}
            onChange={(e) => setForm({ nomDepartement: e.target.value })}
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
              setForm({ nomDepartement: "" });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nom Département</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departements.map((d) => (
            <tr key={d.nomDepartement}>
              <td>{d.nomDepartement}</td>
              <td>
                <button className="btn btn-warning me-2 btn-sm" onClick={() => handleEdit(d)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(d.nomDepartement)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {departements.length === 0 && (
            <tr>
              <td colSpan="2" className="text-center">Aucun département trouvé</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Departement;
