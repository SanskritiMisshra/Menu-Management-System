import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, BrainCircuit } from 'lucide-react';
import api from '../services/api';

const AIRules = () => {
  const [rules, setRules] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ rule_type: 'weather', trigger_value: '', recommended_category_id: '', priority: 0, status: 'active' });

  useEffect(() => { fetchAll(); }, []);
  const fetchAll = async () => {
    try {
      const [a, b] = await Promise.all([api.get('/ai-rules'), api.get('/categories')]);
      setRules(a.data); setCategories(b.data);
    } catch(e) { console.error(e); }
    setLoading(false);
  };

  const openModal = (item = null) => {
    setForm(item ? { ...item } : { rule_type: 'weather', trigger_value: '', recommended_category_id: '', priority: 0, status: 'active' });
    setModal(true);
  };

  const save = async (e) => {
    e.preventDefault();
    if (form.id) await api.put(`/ai-rules/${form.id}`, form);
    else await api.post('/ai-rules', form);
    fetchAll(); setModal(false);
  };

  const remove = async (id) => {
    if (!confirm('Delete this rule?')) return;
    await api.delete(`/ai-rules/${id}`);
    fetchAll();
  };

  const typeColors = { weather: 'badge-info', festival: 'badge-warn', time: 'badge-success', trending: 'badge-muted' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <BrainCircuit size={24} className="text-cyan-400" /> AI Recommendation Rules
          </h1>
          <p className="text-sm text-slate-500 mt-1">Configure smart menu recommendations based on context</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary btn-sm"><Plus size={16} /> Add Rule</button>
      </div>

      {/* Priority legend */}
      <div className="glass-sm p-4 flex items-center gap-6 text-xs text-slate-400">
        <span className="font-semibold text-slate-300">Priority Order:</span>
        <span className="badge badge-warn">Festival (Highest)</span>
        <span className="badge badge-info">Weather</span>
        <span className="badge badge-success">Time-Slot</span>
        <span className="badge badge-muted">Trending (Lowest)</span>
      </div>

      <div className="glass overflow-hidden">
        <div className="table-wrap">
          <table className="table">
            <thead><tr>
              <th>Type</th><th>Trigger Condition</th><th>Recommends</th><th>Priority</th><th>Status</th><th className="text-right">Actions</th>
            </tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="6" className="text-center py-12 text-slate-500">Loading…</td></tr> :
               rules.length === 0 ? <tr><td colSpan="6" className="text-center py-12 text-slate-500">No rules configured</td></tr> :
               rules.map(r => (
                <tr key={r.id}>
                  <td><span className={`badge ${typeColors[r.rule_type] || 'badge-muted'}`}>{r.rule_type}</span></td>
                  <td className="text-white font-medium">When: <span className="text-cyan-400">{r.trigger_value}</span></td>
                  <td className="text-slate-300">{r.category_name || '—'}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[rgba(148,163,184,0.1)] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{width: `${Math.min(r.priority * 10, 100)}%`}} />
                      </div>
                      <span className="text-xs text-slate-400">{r.priority}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${r.status === 'active' ? 'badge-success' : 'badge-muted'}`}>{r.status}</span></td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openModal(r)} className="btn btn-ghost btn-sm p-1.5"><Edit2 size={15} className="text-blue-400" /></button>
                      <button onClick={() => remove(r.id)} className="btn btn-ghost btn-sm p-1.5"><Trash2 size={15} className="text-red-400" /></button>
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
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2"><BrainCircuit size={20} className="text-cyan-400" /> {form.id ? 'Edit Rule' : 'Configure Rule'}</h2>
            <form onSubmit={save} className="space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Rule Type</label>
                <select className="input" value={form.rule_type} onChange={e => setForm({...form, rule_type: e.target.value})}>
                  <option value="weather">Weather-Based</option><option value="festival">Festival-Based</option>
                  <option value="time">Time-Slot</option><option value="trending">Trending</option>
                </select></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Trigger Condition</label>
                <input className="input" value={form.trigger_value} onChange={e => setForm({...form, trigger_value: e.target.value})} placeholder="e.g. Rainy, Diwali, 08:00-11:00" required /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Recommend Category</label>
                <select className="input" value={form.recommended_category_id} onChange={e => setForm({...form, recommended_category_id: e.target.value})} required>
                  <option value="">Select…</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Priority (0-10)</label>
                  <input type="number" min="0" max="10" className="input" value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} required /></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
                  <select className="input" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                  </select></div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[rgba(148,163,184,0.08)]">
                <button type="button" onClick={() => setModal(false)} className="btn btn-ghost btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Save Rule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRules;
