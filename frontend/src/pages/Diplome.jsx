import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Diplome = () => {
  const [diplomes, setDiplomes] = useState([]);
  const [form, setForm] = useState({ typeDiplome: "", anneObtention: "", mention: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState({ typeDiplome: "", anneObtention: "" });

  const fetchDiplomes = async () => {
    try {
      const res = await axios.get(`${API_URL}/diplomes`);
      setDiplomes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDiplomes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.typeDiplome || !form.anneObtention || !form.mention) return alert("Tous les champs sont requis");
    try {
      if (editMode) {
        await axios.put(`${API_URL}/diplomes/${editId.typeDiplome}/${editId.anneObtention}`, form);
        setEditMode(false);
        setEditId({ typeDiplome: "", anneObtention: "" });
      } else {
        await axios.post(`${API_URL}/diplomes`, form);
      }
      setForm({ typeDiplome: "", anneObtention: "", mention: "" });
      fetchDiplomes();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleEdit = (d) => {
    setForm(d);
    setEditMode(true);
    setEditId({ typeDiplome: d.typeDiplome, anneObtention: d.anneObtention });
  };

  const handleDelete = async (typeDiplome, anneObtention) => {
    if (!window.confirm("Supprimer ce diplôme ?")) return;
    try {
      await axios.delete(`${API_URL}/diplomes/${typeDiplome}/${anneObtention}`);
      fetchDiplomes();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Diplômes</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="text" placeholder="Type" className="form-control mb-2" value={form.typeDiplome} onChange={(e) => setForm({...form, typeDiplome: e.target.value})} />
        <input type="number" placeholder="Année d'obtention" className="form-control mb-2" value={form.anneObtention} onChange={(e) => setForm({...form, anneObtention: e.target.value})} />
        <input type="text" placeholder="Mention" className="form-control mb-2" value={form.mention} onChange={(e) => setForm({...form, mention: e.target.value})} />
        <button className="btn btn-primary">{editMode ? "Modifier" : "Ajouter"}</button>
        {editMode && <button type="button" className="btn btn-secondary ms-2" onClick={() => { setEditMode(false); setForm({ typeDiplome: "", anneObtention: "", mention: "" }); }}>Annuler</button>}
      </form>
      <table className="table table-bordered">
        <thead><tr><th>Type</th><th>Année</th><th>Mention</th><th>Actions</th></tr></thead>
        <tbody>
          {diplomes.map(d => (
            <tr key={`${d.typeDiplome}-${d.anneObtention}`}>
              <td>{d.typeDiplome}</td>
              <td>{d.anneObtention}</td>
              <td>{d.mention}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(d)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(d.typeDiplome, d.anneObtention)}>Supprimer</button>
              </td>
            </tr>
          ))}
          {diplomes.length === 0 && <tr><td colSpan="4" className="text-center">Aucun diplôme trouvé</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

export default Diplome;
