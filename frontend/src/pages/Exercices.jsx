import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Exercices = () => {
  const [exercices, setExercices] = useState([]);
  const [form, setForm] = useState({ titreExercice: "", difficulte: "", score: "" });
  const [editMode, setEditMode] = useState(false);
  const [editTitre, setEditTitre] = useState("");

  // --------- Récupérer tous les exercices ----------
  const fetchExercices = async () => {
    try {
      const res = await axios.get(`${API_URL}/exercices`);
      setExercices(res.data);
    } catch (err) {
      console.error("Erreur fetchExercices:", err);
    }
  };

  useEffect(() => {
    fetchExercices();
  }, []);

  // --------- Ajouter ou Modifier un exercice ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titreExercice || !form.difficulte || !form.score) {
      alert("Tous les champs sont requis !");
      return;
    }

    try {
      if (editMode) {
        await axios.put(`${API_URL}/exercices/${editTitre}`, form);
        setEditMode(false);
        setEditTitre("");
      } else {
        await axios.post(`${API_URL}/exercices`, form);
      }
      setForm({ titreExercice: "", difficulte: "", score: "" });
      fetchExercices();
    } catch (err) {
      console.error("Erreur handleSubmit:", err);
    }
  };

  // --------- Supprimer un exercice ----------
  const handleDelete = async (titreExercice) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet exercice ?")) return;
    try {
      await axios.delete(`${API_URL}/exercices/${titreExercice}`);
      fetchExercices();
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  // --------- Préparer la modification ----------
  const handleEdit = (exercice) => {
    setForm({
      titreExercice: exercice.titreExercice,
      difficulte: exercice.difficulte,
      score: exercice.score,
    });
    setEditMode(true);
    setEditTitre(exercice.titreExercice);
  };

  return (
    <>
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
      <h2>Gestion des Exercices</h2>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <label className="form-label">Titre</label>
          <input
            type="text"
            className="form-control"
            value={form.titreExercice}
            onChange={(e) => setForm({ ...form, titreExercice: e.target.value })}
            required
            disabled={editMode} // impossible de modifier le titre lors de l'édition
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Difficulté</label>
          <input
            type="text"
            className="form-control"
            value={form.difficulte}
            onChange={(e) => setForm({ ...form, difficulte: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Score</label>
          <input
            type="number"
            className="form-control"
            value={form.score}
            onChange={(e) => setForm({ ...form, score: e.target.value })}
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
              setForm({ titreExercice: "", difficulte: "", score: "" });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      {/* Liste des exercices */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Difficulté</th>
            <th>Score</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {exercices.map((ex) => (
            <tr key={ex.titreExercice}>
              <td>{ex.titreExercice}</td>
              <td>{ex.difficulte}</td>
              <td>{ex.score}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(ex)}>Modifier</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(ex.titreExercice)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {exercices.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center">Aucun exercice trouvé</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default Exercices;
