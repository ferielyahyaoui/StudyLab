import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Institution = () => {
  const [institutions, setInstitutions] = useState([]);
  const [form, setForm] = useState({
    nom: "",
    nomInstitution: "",
    Ville: "",
    adresseInstitution: "",
    adressemail: "",
    telephoneInstitution: "",
    anneeCreation: "",
    description: ""
  });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  // 🔹 Récupérer toutes les institutions
  const fetchInstitutions = async () => {
    try {
      const res = await axios.get(`${API_URL}/institutions`);
      setInstitutions(res.data);
    } catch (err) {
      console.error("Erreur fetchInstitutions:", err);
    }
  };

  useEffect(() => {
    fetchInstitutions();
  }, []);

  // 🔹 Ajouter ou modifier
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nomInstitution.trim()) {
      return alert("Le nom de l'institution est requis !");
    }

    try {
      if (editMode) {
        await axios.put(`${API_URL}/institutions/${editId}`, form);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/institutions`, form);
      }
      setForm({
        nom: "",
        nomInstitution: "",
        Ville: "",
        adresseInstitution: "",
        adressemail: "",
        telephoneInstitution: "",
        anneeCreation: "",
        description: ""
      });
      fetchInstitutions();
    } catch (err) {
      console.error("Erreur handleSubmit:", err.response?.data || err.message);
    }
  };

  // 🔹 Préparer la modification
  const handleEdit = (i) => {
    setForm({ ...i });
    setEditMode(true);
    setEditId(i.nomInstitution);
  };

  // 🔹 Supprimer
  const handleDelete = async (nomInstitution) => {
    if (!window.confirm("Supprimer cette institution ?")) return;
    try {
      await axios.delete(`${API_URL}/institutions/${nomInstitution}`);
      fetchInstitutions();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Institutions</h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input
            type="text"
            className="form-control"
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Nom Institution</label>
          <input
            type="text"
            className="form-control"
            value={form.nomInstitution}
            onChange={(e) => setForm({ ...form, nomInstitution: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Ville</label>
          <input
            type="text"
            className="form-control"
            value={form.Ville}
            onChange={(e) => setForm({ ...form, Ville: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Adresse</label>
          <input
            type="text"
            className="form-control"
            value={form.adresseInstitution}
            onChange={(e) => setForm({ ...form, adresseInstitution: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={form.adressemail}
            onChange={(e) => setForm({ ...form, adressemail: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Téléphone</label>
          <input
            type="text"
            className="form-control"
            value={form.telephoneInstitution}
            onChange={(e) => setForm({ ...form, telephoneInstitution: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Année de création</label>
          <input
            type="text"
            className="form-control"
            value={form.anneeCreation}
            onChange={(e) => setForm({ ...form, anneeCreation: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary">{editMode ? "Modifier" : "Ajouter"}</button>
        {editMode && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => {
              setEditMode(false);
              setEditId("");
              setForm({
                nom: "",
                nomInstitution: "",
                Ville: "",
                adresseInstitution: "",
                adressemail: "",
                telephoneInstitution: "",
                anneeCreation: "",
                description: ""
              });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      {/* Table des institutions */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Nom Institution</th>
            <th>Ville</th>
            <th>Adresse</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Année</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {institutions.map((i) => (
            <tr key={i.nomInstitution}>
              <td>{i.nom}</td>
              <td>{i.nomInstitution}</td>
              <td>{i.Ville}</td>
              <td>{i.adresseInstitution}</td>
              <td>{i.adressemail}</td>
              <td>{i.telephoneInstitution}</td>
              <td>{i.anneeCreation}</td>
              <td>{i.description}</td>
              <td>
                <button className="btn btn-warning me-2 btn-sm" onClick={() => handleEdit(i)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i.nomInstitution)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {institutions.length === 0 && (
            <tr>
              <td colSpan="9" className="text-center">Aucune institution trouvée</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Institution;
