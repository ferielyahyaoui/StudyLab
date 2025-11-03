import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Attestation = () => {
  const [attestations, setAttestations] = useState([]);
  const [form, setForm] = useState({ titreAttestation: "", dateObtention: "", organisme: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  const fetchAttestations = async () => {
    try {
      const res = await axios.get(`${API_URL}/attestations`);
      setAttestations(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(()=>{fetchAttestations();},[]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.titreAttestation || !form.dateObtention || !form.organisme) return alert("Tous les champs sont requis");
    try {
      if (editMode) {
        await axios.put(`${API_URL}/attestations/${editId}`, form);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/attestations`, form);
      }
      setForm({ titreAttestation: "", dateObtention: "", organisme: "" });
      fetchAttestations();
    } catch (err) { console.error(err.response?.data || err.message); }
  };

  const handleEdit = (a) => {
    setForm(a);
    setEditMode(true);
    setEditId(a.titreAttestation);
  };

  const handleDelete = async (titreAttestation) => {
    if(!window.confirm("Supprimer cette attestation ?")) return;
    try {
      await axios.delete(`${API_URL}/attestations/${titreAttestation}`);
      fetchAttestations();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Attestations</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" className="form-control mb-2" placeholder="Titre" value={form.titreAttestation} onChange={(e)=>setForm({...form, titreAttestation: e.target.value})} />
        <input type="date" className="form-control mb-2" value={form.dateObtention} onChange={(e)=>setForm({...form, dateObtention: e.target.value})} />
        <input type="text" className="form-control mb-2" placeholder="Organisme" value={form.organisme} onChange={(e)=>setForm({...form, organisme: e.target.value})} />
        <button className="btn btn-primary">{editMode ? "Modifier" : "Ajouter"}</button>
      </form>
      <table className="table table-bordered">
        <thead><tr><th>Titre</th><th>Date</th><th>Organisme</th><th>Actions</th></tr></thead>
        <tbody>
          {attestations.map(a=>(
            <tr key={a.titreAttestation}>
              <td>{a.titreAttestation}</td>
              <td>{a.dateObtention}</td>
              <td>{a.organisme}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={()=>handleEdit(a)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(a.titreAttestation)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attestation;
