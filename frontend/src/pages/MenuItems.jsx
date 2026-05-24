import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, ImageIcon } from 'lucide-react';
import api from '../services/api';

const MenuItems = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', cuisine_id: '', category_id: '', food_type: 'veg', status: 'available' });
  const [imgFile, setImgFile] = useState(null);

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    try {
      const [a, b, c] = await Promise.all([api.get('/menu-items'), api.get('/categories'), api.get('/cuisines')]);
      setItems(a.data); setCategories(b.data); setCuisines(c.data);
    } catch(e) { console.error(e); }
    setLoading(false);
  };

  const openModal = (item = null) => {
    setForm(item ? { ...item } : { name: '', description: '', cuisine_id: '', category_id: '', food_type: 'veg', status: 'available' });
    setImgFile(null); setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v != null) fd.append(k, v); });
    if (imgFile) fd.append('image', imgFile);
    const cfg = { headers: { 'Content-Type': 'multipart/form-data' }};
    if (form.id) await api.put(`/menu-items/${form.id}`, fd, cfg);
    else await api.post('/menu-items', fd, cfg);
    fetchAll(); setModal(false);
  };

  const remove = async (id) => {
    if (!confirm('Delete this item?')) return;
    await api.delete(`/menu-items/${id}`);
    fetchAll();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Menu Items</h1>
          <p className="text-sm text-slate-500 mt-1">Manage dishes, pricing, and availability</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> Add Dish</button>
      </div>

      <div className="glass overflow-hidden">
        <div className="table-wrap">
          <table className="table">
            <thead><tr>
              <th style={{width:'60px'}}></th><th>Name</th><th>Category / Cuisine</th><th>Type</th><th>Status</th><th className="text-right">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="6" className="text-center py-12 text-slate-500">Loading…</td></tr> :
               items.length === 0 ? <tr><td colSpan="6" className="text-center py-12 text-slate-500">No items found</td></tr> :
               items.map(item => (
                <tr key={item.id}>
                  <td>
                    {item.image ?
                      <img src={`http://localhost:5000${item.image}`} alt="" className="w-10 h-10 rounded-lg object-cover border border-[rgba(148,163,184,0.1)]" /> :
                      <div className="w-10 h-10 rounded-lg bg-[rgba(148,163,184,0.06)] flex items-center justify-center text-slate-600"><Utensils size={16} /></div>
                    }
                  </td>
                  <td>
                    <div className="font-medium text-white">{item.name}</div>
                    <div className="text-xs text-slate-500 truncate max-w-[180px]">{item.description}</div>
                  </td>
                  <td>
                    <div className="text-sm text-slate-300">{item.category_name || '—'}</div>
                    <div className="text-xs text-slate-500">{item.cuisine_name || '—'}</div>
                  </td>
                  <td><span className={`badge ${item.food_type === 'veg' ? 'badge-success' : 'badge-danger'}`}>{item.food_type?.toUpperCase()}</span></td>
                  <td><span className={`badge ${item.status === 'available' ? 'badge-info' : 'badge-muted'}`}>{item.status}</span></td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal(item)} className="btn btn-ghost btn-sm p-1.5"><Edit2 size={15} className="text-blue-400" /></button>
                      <button onClick={() => remove(item.id)} className="btn btn-ghost btn-sm p-1.5"><Trash2 size={15} className="text-red-400" /></button>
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
          <div className="modal glass" style={{maxWidth:'600px'}} onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-white mb-6">{form.id ? 'Edit Dish' : 'New Dish'}</h2>
            <form onSubmit={save} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                  <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Food Type</label>
                  <select className="input" value={form.food_type} onChange={e => setForm({...form, food_type: e.target.value})}>
                    <option value="veg">Vegetarian</option><option value="non-veg">Non-Vegetarian</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Category</label>
                  <select className="input" value={form.category_id||''} onChange={e => setForm({...form, category_id: e.target.value})} required>
                    <option value="">Select…</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Cuisine</label>
                  <select className="input" value={form.cuisine_id||''} onChange={e => setForm({...form, cuisine_id: e.target.value})}>
                    <option value="">Select…</option>
                    {cuisines.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select></div>
              </div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                <textarea className="input min-h-[70px] resize-none" value={form.description||''} onChange={e => setForm({...form, description: e.target.value})} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
                  <select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                    <option value="available">Available</option><option value="unavailable">Unavailable</option>
                  </select></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Image</label>
                  <input type="file" onChange={e => setImgFile(e.target.files[0])} accept="image/jpeg,image/png,image/webp"
                    className="text-sm text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-500/10 file:text-blue-400 hover:file:bg-blue-500/20 cursor-pointer" /></div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[rgba(148,163,184,0.08)]">
                <button type="button" onClick={() => setModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">{form.id ? 'Save' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Need this import for the fallback icon
import { Utensils } from 'lucide-react';

export default MenuItems;
