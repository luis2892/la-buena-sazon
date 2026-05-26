import { useEffect, useState } from 'react';
import api from '../../lib/api';

const ESTADOS = ['pendiente', 'confirmada', 'completada', 'cancelada'];
const COLORS = { pendiente: 'bg-yellow-100 text-yellow-700', confirmada: 'bg-blue-100 text-blue-700', completada: 'bg-green-100 text-green-700', cancelada: 'bg-red-100 text-red-700' };

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [filter, setFilter] = useState('all');

  const load = () => api.get('/reservations').then(r => setReservations(r.data));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, estado) => {
    await api.put(`/reservations/${id}`, { estado });
    load();
  };

  const remove = async id => {
    if (!confirm('¿Cancelar esta reserva?')) return;
    await api.delete(`/reservations/${id}`);
    load();
  };

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.estado === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold text-dark">Reservas</h1>
        <div className="flex gap-2">
          {['all', ...ESTADOS].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize ${filter === s ? 'bg-primary text-white' : 'bg-white border hover:bg-gray-50'}`}>
              {s === 'all' ? 'Todas' : s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && <p className="text-center text-gray-400 py-12">No hay reservas</p>}
        {filtered.map(r => (
          <div key={r.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between gap-4">
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div>
                <p className="font-semibold text-dark">{r.nombre}</p>
                <p className="text-gray-400 text-xs">{r.email}</p>
              </div>
              <div>
                <p className="font-semibold">{r.fecha}</p>
                <p className="text-gray-400 text-xs">{r.hora} · {r.personas} personas</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">{r.mensaje || '—'}</p>
              </div>
              <div>
                <select value={r.estado} onChange={e => updateStatus(r.id, e.target.value)}
                  className={`px-2 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${COLORS[r.estado]}`}>
                  {ESTADOS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <button onClick={() => remove(r.id)} className="text-red-400 hover:text-red-600 text-xs shrink-0">Eliminar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
