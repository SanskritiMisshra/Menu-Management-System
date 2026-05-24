import React, { useState, useEffect } from 'react';
import { Search, Shield, Clock, RefreshCw } from 'lucide-react';
import api from '../services/api';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { fetch(); }, []);
  const fetch = () => api.get('/audit-logs').then(r => setLogs(r.data)).catch(console.error).finally(() => setLoading(false));

  const actionColors = { CREATE: 'badge-success', UPDATE: 'badge-info', DELETE: 'badge-danger' };

  const filtered = logs.filter(l =>
    (l.user_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.entity_type || '').toLowerCase().includes(search.toLowerCase()) ||
    (l.action_type || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Shield size={24} className="text-cyan-400" /> Audit Logs
          </h1>
          <p className="text-sm text-slate-500 mt-1">Enterprise-wide activity monitoring & compliance</p>
        </div>
        <button onClick={fetch} className="btn btn-ghost btn-sm"><RefreshCw size={15} /> Refresh</button>
      </div>

      <div className="glass overflow-hidden">
        <div className="p-4 border-b border-[rgba(148,163,184,0.08)]">
          <div className="relative max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search logs…" className="input pl-9 text-sm" />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead><tr>
              <th>Timestamp</th><th>User</th><th>Action</th><th>Entity</th><th>IP Address</th>
            </tr></thead>
            <tbody>
              {loading ? <tr><td colSpan="5" className="text-center py-12 text-slate-500">Loading…</td></tr> :
               filtered.length === 0 ? <tr><td colSpan="5" className="text-center py-12 text-slate-500">No logs found</td></tr> :
               filtered.map(l => (
                <tr key={l.id}>
                  <td>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock size={14} className="text-slate-600 shrink-0" />
                      <span className="text-sm">{new Date(l.created_at).toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="font-medium text-slate-200">{l.user_name || 'System'}</td>
                  <td><span className={`badge ${actionColors[l.action_type] || 'badge-muted'}`}>{l.action_type}</span></td>
                  <td>
                    <span className="capitalize text-slate-300">{l.entity_type}</span>
                    <span className="text-slate-600 ml-1">#{l.entity_id}</span>
                  </td>
                  <td className="font-mono text-xs text-slate-500">{l.user_ip || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;
