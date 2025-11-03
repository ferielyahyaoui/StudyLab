import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Support = () => {
  const [supports, setSupports] = useState([]);
  const [form, setForm] = useState({ titreSupport: "", formatSupport: "", tailleSupport: "" });
  const [editMode, setEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  // --------- Récupérer tous les supports ----------  
  const fetchSupports = async () => {
    try {
      const res = await axios.get(`${API_URL}/supports`);
      setSupports(res.data);
    } catch (err) {
      console.error("Erreur fetchSupports:", err);
    }
  };

  useEffect(() => {
    fetchSupports();
  }, []);

  // --------- Ajouter ou Modifier un support ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titreSupport || !form.formatSupport || !form.tailleSupport) {
      alert("Tous les champs sont requis !");
      return;
    }

    try {
      if (editMode) {
        await axios.put(`${API_URL}/supports/${editIndex}`, form);
        setEditMode(false);
        setEditIndex(null);
      } else {
        await axios.post(`${API_URL}/supports`, form);
      }
      setForm({ titreSupport: "", formatSupport: "", tailleSupport: "" });
      fetchSupports();
    } catch (err) {
      console.error("Erreur handleSubmit:", err);
    }
  };

  // --------- Supprimer un support ----------
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce support ?")) return;
    try {
      await axios.delete(`${API_URL}/supports/${id}`);
      fetchSupports();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  // --------- Préparer la modification ----------
  const handleEdit = (support, index) => {
    setForm({
      titreSupport: support.titreSupport,
      formatSupport: support.formatSupport,
      tailleSupport: support.tailleSupport,
    });
    setEditMode(true);
    setEditIndex(index);
  };

  return (
    <>
      {/* Navbar */}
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

      {/* Formulaire Support */}
      <div className="container mt-5 pt-5">
        <h2>Gestion des Supports</h2>

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Titre</label>
            <input
              type="text"
              className="form-control"
              value={form.titreSupport}
              onChange={(e) => setForm({ ...form, titreSupport: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Format</label>
            <input
              type="text"
              className="form-control"
              value={form.formatSupport}
              onChange={(e) => setForm({ ...form, formatSupport: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Taille</label>
            <input
              type="text"
              className="form-control"
              value={form.tailleSupport}
              onChange={(e) => setForm({ ...form, tailleSupport: e.target.value })}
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
                setEditIndex(null);
                setForm({ titreSupport: "", formatSupport: "", tailleSupport: "" });
              }}
            >
              Annuler
            </button>
          )}
        </form>

        {/* Liste des Supports */}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Format</th>
              <th>Taille</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {supports.map((sup, index) => (
              <tr key={index}>
                <td>{sup.titreSupport}</td>
                <td>{sup.formatSupport}</td>
                <td>{sup.tailleSupport}</td>
                <td>
                  <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(sup, index)}>Modifier</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(index)}>Supprimer</button>
                </td>
              </tr>
            ))}
            {supports.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center">Aucun support trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Support;
