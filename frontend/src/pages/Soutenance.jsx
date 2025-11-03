import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Soutenance = () => {
  const [soutenances, setSoutenances] = useState([]);
  const [form, setForm] = useState({ dateSoutenance: "", noteSoutenance: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  // 🔹 Récupérer toutes les soutenances
  const fetchSoutenances = async () => {
    try {
      const res = await axios.get(`${API_URL}/soutenances`);
      setSoutenances(res.data);
    } catch (err) {
      console.error("Erreur fetchSoutenances:", err);
    }
  };

  useEffect(() => {
    fetchSoutenances();
  }, []);

  // 🔹 Ajouter ou modifier une soutenance
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.dateSoutenance.trim() || form.noteSoutenance === "") {
      return alert("Tous les champs sont requis !");
    }

    // Convertir la note en nombre
    const payload = {
      dateSoutenance: form.dateSoutenance,
      noteSoutenance: parseFloat(form.noteSoutenance),
    };

    try {
      if (editMode) {
        await axios.put(`${API_URL}/soutenances/${editId}`, payload);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/soutenances`, payload);
      }
      setForm({ dateSoutenance: "", noteSoutenance: "" });
      fetchSoutenances();
    } catch (err) {
      console.error("Erreur handleSubmit:", err.response?.data || err.message);
    }
  };

  // 🔹 Préparer la modification
  const handleEdit = (s) => {
    setForm({
      dateSoutenance: s.dateSoutenance,
      noteSoutenance: s.noteSoutenance.toString(),
    });
    setEditMode(true);
    setEditId(s.dateSoutenance);
  };

  // 🔹 Supprimer une soutenance
  const handleDelete = async (dateSoutenance) => {
    if (!window.confirm("Supprimer cette soutenance ?")) return;
    try {
      await axios.delete(`${API_URL}/soutenances/${dateSoutenance}`);
      fetchSoutenances();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  return (
    <>
      {/* 🔹 Navbar */}
  <nav className="navbar navbar-expand-lg navbar-dark" style={{
  background: "rgba(0, 0, 0, 0.8)",
  padding: "15px 40px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 10,
}}>
  <div className="container-fluid d-flex justify-content-between align-items-center">
    <a className="navbar-brand fw-bold" href="/" style={{ fontSize: "1.6rem" }}>
      <span style={{ color: "#6a11cb" }}>Study</span>
      <span style={{ color: "#fff" }}>Lab</span>
    </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
      aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav ms-auto d-flex flex-row mb-0 align-items-center">
        <li className="nav-item mx-2"><a href="/" className="nav-link text-white">Home</a></li>
        <li className="nav-item mx-2"><a href="/about" className="nav-link text-white">About</a></li>

        {/* Resources Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Resources
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/course">Courses</a></li>
            <li><a className="dropdown-item" href="/examens">Examens</a></li>
            <li><a className="dropdown-item" href="/support">Supports</a></li>
            <li><a className="dropdown-item" href="/exercices">Exercices</a></li>
          </ul>
        </li>

        {/* Events Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Events
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/coursenligne">Cours en Ligne</a></li>
            <li><a className="dropdown-item" href="/devoir">Devoir</a></li>
            <li><a className="dropdown-item" href="/soutenance">Soutenance</a></li>
          </ul>
        </li>
{/* Institutions Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Institutions
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/Institutions">Institutions</a></li>
            <li><a className="dropdown-item" href="/classe">Classe</a></li>
            <li><a className="dropdown-item" href="/departement">Departement</a></li>
          </ul>
        </li>

        {/* Matière Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Matières
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/matiere">Matière Scientifique</a></li>
          </ul>
        </li>

        {/* Evaluation Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Evaluation
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/evaluation">Note</a></li>
            <li><a className="dropdown-item" href="/diplome">Diplôme</a></li>
            <li><a className="dropdown-item" href="/diplome">Attestation</a></li>
          </ul>
        </li>

        {/* Projet Dropdown */}
        <li className="nav-item dropdown mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Projets
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/projetindividuel">Projet Individuel</a></li>
            <li><a className="dropdown-item" href="/projetgroupe">Projet Groupe</a></li>
          </ul>
        </li>
         <li className="av-item mx-2">
          <a className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Diplome
          </a>
         
        </li>

        {/* Profile */}
        <li className="nav-item mx-2">
          <a href="/userprofile" className="nav-link text-white active">Profile</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

      {/* 🔹 Contenu */}
      <div className="container mt-5 pt-5">
        <h2>Gestion des Soutenances</h2>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Date de Soutenance</label>
            <input
              type="date"
              className="form-control"
              value={form.dateSoutenance}
              onChange={(e) => setForm({ ...form, dateSoutenance: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Note de Soutenance</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={form.noteSoutenance}
              onChange={(e) => setForm({ ...form, noteSoutenance: e.target.value })}
              required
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
                setForm({ dateSoutenance: "", noteSoutenance: "" });
              }}
            >
              Annuler
            </button>
          )}
        </form>

        {/* Table des soutenances */}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Date</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {soutenances.length > 0 ? soutenances.map((s) => (
              <tr key={s.dateSoutenance}>
                <td>{s.dateSoutenance}</td>
                <td>{s.noteSoutenance}</td>
                <td>
                  <button className="btn btn-warning me-2 btn-sm" onClick={() => handleEdit(s)}>Modifier</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.dateSoutenance)}>Supprimer</button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="3" className="text-center">Aucune soutenance trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Soutenance;
