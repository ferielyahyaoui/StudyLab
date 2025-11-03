import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Examens = () => {
  const [examens, setExamens] = useState([]);
  const [form, setForm] = useState({ titreExamen: "", dateExamen: "", duree: "" });
  const [editMode, setEditMode] = useState(false);
  const [editTitre, setEditTitre] = useState("");

  // --------- Récupérer tous les examens ----------
  const fetchExamens = async () => {
    try {
      const res = await axios.get(`${API_URL}/examens`);
      setExamens(res.data);
    } catch (err) {
      console.error("Erreur fetchExamens:", err);
    }
  };

  useEffect(() => {
    fetchExamens();
  }, []);

  // --------- Ajouter ou Modifier un examen ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titreExamen || !form.dateExamen || !form.duree) {
      alert("Tous les champs sont requis !");
      return;
    }

    try {
      if (editMode) {
        await axios.put(`${API_URL}/examens/${editTitre}`, form);
        setEditMode(false);
        setEditTitre("");
      } else {
        await axios.post(`${API_URL}/examens`, form);
      }
      setForm({ titreExamen: "", dateExamen: "", duree: "" });
      fetchExamens();
    } catch (err) {
      console.error("Erreur handleSubmit:", err);
    }
  };

  // --------- Supprimer un examen ----------
  const handleDelete = async (titreExamen) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet examen ?")) return;
    try {
      await axios.delete(`${API_URL}/examens/${titreExamen}`);
      fetchExamens();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  // --------- Préparer la modification ----------
  const handleEdit = (examen) => {
    setForm({
      titreExamen: examen.titreExamen,
      dateExamen: examen.dateExamen,
      duree: examen.duree,
    });
    setEditMode(true);
    setEditTitre(examen.titreExamen);
  };

  return (
    <>    {/* Navbar */}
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

    <div className="container mt-5 pt-5">
      <h2>Gestion des Examens</h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Titre</label>
          <input
            type="text"
            className="form-control"
            value={form.titreExamen}
            onChange={(e) => setForm({ ...form, titreExamen: e.target.value })}
            required
            disabled={editMode} // impossible de modifier le titre
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Date</label>
          <input
            type="date"
            className="form-control"
            value={form.dateExamen}
            onChange={(e) => setForm({ ...form, dateExamen: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Durée</label>
          <input
            type="text"
            className="form-control"
            value={form.duree}
            onChange={(e) => setForm({ ...form, duree: e.target.value })}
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
              setEditTitre("");
              setForm({ titreExamen: "", dateExamen: "", duree: "" });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      {/* Liste des examens */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Date</th>
            <th>Durée</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {examens.map((ex) => (
            <tr key={ex.titreExamen}>
              <td>{ex.titreExamen}</td>
              <td>{ex.dateExamen}</td>
              <td>{ex.duree}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(ex)}>Modifier</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(ex.titreExamen)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {examens.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">Aucun examen trouvé</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default Examens;
