import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, ChevronRight } from 'lucide-react';
import api from '../services/api';

const Categories = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', status: 'active', parent_id: '' });
  const [search, setSearch] = useState('');

  useEffect(() => { fetch(); }, []);
  const fetch = () => api.get('/categories').then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false));

  const openModal = (item = null) => {
    setForm(item ? { ...item } : { name: '', description: '', status: 'active', parent_id: '' });
    setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (form.id) await api.put(`/categories/${form.id}`, form);
      else await api.post('/categories', form);
      fetch(); setModal(false);
    } catch (err) { console.error(err); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this category?')) return;
    await api.delete(`/categories/${id}`);
    fetch();
  };

  const filtered = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your menu category hierarchy</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> Add Category</button>
      </div>

      <div className="glass overflow-hidden">
        <div className="p-4 border-b border-[rgba(148,163,184,0.08)] flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search categories…" className="input pl-9 text-sm" />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead><tr>
              <th>Name</th><th>Parent</th><th>Description</th><th>Status</th><th className="text-right">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="5" className="text-center py-12 text-slate-500">Loading…</td></tr> :
               filtered.length === 0 ? <tr><td colSpan="5" className="text-center py-12 text-slate-500">No categories found</td></tr> :
               filtered.map(c => (
                <tr key={c.id}>
                  <td className="font-medium text-white">{c.name}</td>
                  <td className="text-slate-400">{c.parent_name || '—'}</td>
                  <td className="text-slate-400 max-w-[200px] truncate">{c.description || '—'}</td>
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
            <h2 className="text-lg font-bold text-white mb-6">{form.id ? 'Edit Category' : 'New Category'}</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Parent Category</label>
                <select className="input" value={form.parent_id || ''} onChange={e => setForm({...form, parent_id: e.target.value})}>
                  <option value="">None (Top Level)</option>
                  {data.filter(c => c.id !== form.id).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                <textarea className="input min-h-[80px] resize-none" value={form.description || ''} onChange={e => setForm({...form, description: e.target.value})} /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
                <select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                  <option value="active">Active</option><option value="inactive">Inactive</option>
                </select></div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[rgba(148,163,184,0.08)]">
                <button type="button" onClick={() => setModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">{form.id ? 'Save Changes' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
