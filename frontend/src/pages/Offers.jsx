import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Percent } from 'lucide-react';
import api from '../services/api';

const Offers = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', discount_percentage: '', start_date: '', end_date: '', status: 'active' });

  useEffect(() => { fetch(); }, []);
  const fetch = () => api.get('/offers').then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false));

  const openModal = (item = null) => {
    if (item) setForm({ ...item, start_date: new Date(item.start_date).toISOString().slice(0,16), end_date: new Date(item.end_date).toISOString().slice(0,16) });
    else setForm({ title: '', description: '', discount_percentage: '', start_date: '', end_date: '', status: 'active' });
    setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    if (form.id) await api.put(`/offers/${form.id}`, form);
    else await api.post('/offers', form);
    fetch(); setModal(false);
  };

  const remove = async (id) => {
    if (!confirm('Delete this offer?')) return;
    await api.delete(`/offers/${id}`);
    fetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Festival & Special Offers</h1>
          <p className="text-sm text-slate-500 mt-1">Create and manage promotional offers</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> New Offer</button>
      </div>

      {loading ? <div className="text-center py-20 text-slate-500">Loading…</div> :
       data.length === 0 ? (
        <div className="glass p-16 text-center">
          <Percent size={40} className="mx-auto text-slate-600 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No offers yet</h3>
          <p className="text-sm text-slate-400 mb-6">Create your first promotional offer</p>
          <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> Create Offer</button>
        </div>
       ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map(o => (
            <div key={o.id} className="glass p-6 group hover:border-blue-500/20 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-base font-semibold text-white pr-4 leading-snug">{o.title}</h3>
                <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent whitespace-nowrap">{o.discount_percentage}%</span>
              </div>
              <p className="text-sm text-slate-400 line-clamp-2 mb-4">{o.description}</p>
              <div className="text-xs text-slate-500 space-y-1 mb-5">
                <p>Starts: {new Date(o.start_date).toLocaleDateString()}</p>
                <p>Ends: {new Date(o.end_date).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-[rgba(148,163,184,0.06)]">
                <span className={`badge ${o.status === 'active' ? 'badge-success' : 'badge-muted'}`}>{o.status}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openModal(o)} className="btn btn-ghost btn-sm p-1.5"><Edit2 size={14} className="text-blue-400" /></button>
                  <button onClick={() => remove(o.id)} className="btn btn-ghost btn-sm p-1.5"><Trash2 size={14} className="text-red-400" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
       )}

      {modal && (
        <div className="overlay" onClick={() => setModal(false)}>
          <div className="modal glass" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-white mb-6">{form.id ? 'Edit Offer' : 'New Offer'}</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
                <input className="input" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                <textarea className="input min-h-[60px] resize-none" value={form.description||''} onChange={e => setForm({...form, description: e.target.value})} /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Discount %</label>
                <input type="number" step="0.01" className="input" value={form.discount_percentage} onChange={e => setForm({...form, discount_percentage: e.target.value})} required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Start</label>
                  <input type="datetime-local" className="input" value={form.start_date} onChange={e => setForm({...form, start_date: e.target.value})} required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">End</label>
                  <input type="datetime-local" className="input" value={form.end_date} onChange={e => setForm({...form, end_date: e.target.value})} required /></div>
              </div>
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

export default Offers;
