import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const CoursEnLigne = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ plateforme: "", url: "" });
  const [editMode, setEditMode] = useState(false);
  const [originalPlateforme, setOriginalPlateforme] = useState("");

  // Récupérer tous les cours en ligne
  const fetchCoursEnLigne = async () => {
    try {
      const res = await axios.get(`${API_URL}/coursenligne`);
      setCourses(res.data);
    } catch (err) {
      console.error("Erreur fetchCoursEnLigne:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchCoursEnLigne();
  }, []);

  // Ajouter ou modifier un cours en ligne
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.plateforme.trim() || !form.url.trim()) {
      return alert("Tous les champs sont requis !");
    }

    try {
      if (editMode) {
        // PUT -> modifier le cours en ligne. Utilise originalPlateforme comme identifiant.
        await axios.put(`${API_URL}/coursenligne/${encodeURIComponent(originalPlateforme)}`, form, {
          headers: { "Content-Type": "application/json" },
        });
        setEditMode(false);
        setOriginalPlateforme("");
      } else {
        // POST -> ajouter nouveau cours
        await axios.post(`${API_URL}/coursenligne`, form, {
          headers: { "Content-Type": "application/json" },
        });
      }

      setForm({ plateforme: "", url: "" });
      fetchCoursEnLigne();
    } catch (err) {
      console.error("Erreur handleSubmit:", err.response?.data || err.message);
      // Optionnel : afficher message utilisateur
      const msg = err.response?.data?.detail || err.response?.data || err.message;
      alert(`Erreur: ${JSON.stringify(msg)}`);
    }
  };

  // Préparer la modification
  const handleEdit = (course) => {
    setForm({ plateforme: course.plateforme, url: course.url });
    setEditMode(true);
    setOriginalPlateforme(course.plateforme);
    // scroll ou focus si tu veux
  };

  // Supprimer un cours en ligne
  const handleDelete = async (plateforme) => {
    if (!window.confirm(`Supprimer le cours en ligne "${plateforme}" ?`)) return;
    try {
      await axios.delete(`${API_URL}/coursenligne/${encodeURIComponent(plateforme)}`);
      fetchCoursEnLigne();
    } catch (err) {
      console.error("Erreur handleDelete:", err.response?.data || err.message);
      alert(`Erreur suppression: ${err.response?.data?.detail || err.message}`);
    }
  };

  return (
    <>
      {/* Navbar identique à Courses */}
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
        <h2>Gestion des Cours en Ligne</h2>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Plateforme</label>
            <input
              type="text"
              className="form-control"
              value={form.plateforme}
              onChange={(e) => setForm({ ...form, plateforme: e.target.value })}
              required
              // si tu veux interdire la modification de la clé pendant l'édition, tu peux décommenter :
              // disabled={editMode}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">URL</label>
            <input
              type="text"
              className="form-control"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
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
                setOriginalPlateforme("");
                setForm({ plateforme: "", url: "" });
              }}
            >
              Annuler
            </button>
          )}
        </form>

        {/* Table des cours en ligne */}
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Plateforme</th>
              <th>URL</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.plateforme || c.id || JSON.stringify(c)}>
                <td>{c.plateforme}</td>
                <td>{c.url}</td>
                <td>
                  <button className="btn btn-warning me-2 btn-sm" onClick={() => handleEdit(c)}>Modifier</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.plateforme)}>Supprimer</button>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center">Aucun cours en ligne trouvé</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CoursEnLigne;
