import React, { useEffect, useState } from "react";
import { Nav, NavDropdown } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/signin"; // Redirige vers la page de connexion
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Chargement...</p>;
  if (!user) return <p style={{ textAlign: "center", marginTop: "50px" }}>Utilisateur non trouvé</p>;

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
      {/* Profil card */}
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          paddingTop: "80px",
          marginLeft:"500px",
          width:"500px"
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "18px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
            padding: "50px 40px",
            width: "100%",
            maxWidth: "500px",
            textAlign: "center",
            animation: "fadeIn 0.7s ease-in-out",
          }}
        >
          <h2 style={{ color: "#222", fontWeight: "700", marginBottom: "20px" }}>
            Profil {user.nom} {user.prenom}
          </h2>

          <div style={{ textAlign: "left", lineHeight: "1.8", fontSize: "16px", color: "#333", marginBottom: "30px" }}>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Adresse:</strong> {user.adresse}</p>
            <p><strong>Date de naissance:</strong> {user.dateNaissance}</p>
            <p><strong>Téléphone:</strong> {user.telephone}</p>
            <p><strong>Role:</strong> {user.role}</p>
            {user.role.toLowerCase() === "etudiant" && (
              <>
                <p><strong>Matricule:</strong> {user.matricule}</p>
                <p><strong>Niveau:</strong> {user.niveau}</p>
              </>
            )}
            {user.role.toLowerCase() === "enseignant" && (
              <p><strong>Salaire:</strong> {user.salaire} TND</p>
            )}
          </div>

          {/* Bouton Logout */}
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              background: "linear-gradient(90deg, #6a11cb, #2575fc)",
              border: "none",
              borderRadius: "10px",
              padding: "12px",
              color: "#fff",
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-15px); }
            to { opacity: 1; transform: translateY(0); }
          }
      `}</style>
    </>
  );
};

export default UserProfile;
