import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import api from '../services/api';

const Cuisines = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', status: 'active' });

  useEffect(() => { fetch(); }, []);
  const fetch = () => api.get('/cuisines').then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false));

  const openModal = (item = null) => {
    setForm(item ? { ...item } : { name: '', status: 'active' });
    setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    if (form.id) await api.put(`/cuisines/${form.id}`, form);
    else await api.post('/cuisines', form);
    fetch(); setModal(false);
  };

  const remove = async (id) => {
    if (!confirm('Delete this cuisine?')) return;
    await api.delete(`/cuisines/${id}`);
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Cuisines</h1>
          <p className="text-sm text-slate-500 mt-1">Manage cuisine types for your menu</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> Add Cuisine</button>
      </div>

      <div className="glass overflow-hidden">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="3" className="text-center py-12 text-slate-500">Loading…</td></tr> :
               data.length === 0 ? <tr><td colSpan="3" className="text-center py-12 text-slate-500">No cuisines found</td></tr> :
               data.map(c => (
                <tr key={c.id}>
                  <td className="font-medium text-white">{c.name}</td>
                  <td><span className={`badge ${c.status === 'active' ? 'badge-success' : 'badge-muted'}`}>{c.status}</span></td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal(c)} className="btn btn-ghost btn-sm p-1.5"><Edit2 size={15} className="text-blue-400" /></button>
                      <button onClick={() => remove(c.id)} className="btn btn-ghost btn-sm p-1.5"><Trash2 size={15} className="text-red-400" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="overlay" onClick={() => setModal(false)}>
          <div className="modal glass" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-white mb-6">{form.id ? 'Edit Cuisine' : 'New Cuisine'}</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
                <select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="active">Active</option><option value="inactive">Inactive</option>
                </select></div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[rgba(148,163,184,0.08)]">
                <button type="button" onClick={() => setModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cuisines;
