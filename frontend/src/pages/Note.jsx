import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

const Note = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ dateEvaluation: "", noteMax: "", typeEvaluation: "" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${API_URL}/notes`);
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.dateEvaluation || !form.noteMax || !form.typeEvaluation) return alert("Tous les champs sont requis");
    try {
      if (editMode) {
        await axios.put(`${API_URL}/notes/${editId}`, form);
        setEditMode(false);
        setEditId("");
      } else {
        await axios.post(`${API_URL}/notes`, form);
      }
      setForm({ dateEvaluation: "", noteMax: "", typeEvaluation: "" });
      fetchNotes();
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleEdit = (n) => {
    setForm(n);
    setEditMode(true);
    setEditId(n.dateEvaluation);
  };

  const handleDelete = async (dateEvaluation) => {
    if (!window.confirm("Supprimer cette note ?")) return;
    try {
      await axios.delete(`${API_URL}/notes/${dateEvaluation}`);
      fetchNotes();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Gestion des Notes</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <input type="date" className="form-control mb-2" value={form.dateEvaluation} onChange={(e)=>setForm({...form, dateEvaluation: e.target.value})} />
        <input type="number" step="0.01" className="form-control mb-2" placeholder="Note max" value={form.noteMax} onChange={(e)=>setForm({...form, noteMax: e.target.value})} />
        <input type="text" className="form-control mb-2" placeholder="Type d'évaluation" value={form.typeEvaluation} onChange={(e)=>setForm({...form, typeEvaluation: e.target.value})} />
        <button className="btn btn-primary">{editMode ? "Modifier" : "Ajouter"}</button>
      </form>
      <table className="table table-bordered">
        <thead><tr><th>Date</th><th>Note max</th><th>Type</th><th>Actions</th></tr></thead>
        <tbody>
          {notes.map(n => (
            <tr key={n.dateEvaluation}>
              <td>{n.dateEvaluation}</td>
              <td>{n.noteMax}</td>
              <td>{n.typeEvaluation}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={()=>handleEdit(n)}>Modifier</button>
                <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(n.dateEvaluation)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Note;
