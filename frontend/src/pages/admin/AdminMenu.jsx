import { useEffect, useState } from 'react';
import api from '../../lib/api';

const EMPTY = { nombre: '', descripcion: '', precio: '', categoria: 'entradas', imagen_url: '', disponible: true };

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const load = () => api.get('/menu').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setEditing(null); setModal(true); };
  const openEdit = item => { setForm({ ...item, precio: String(item.precio) }); setEditing(item.id); setModal(true); };

  const save = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editing) await api.put(`/menu/${editing}`, form);
      else await api.post('/menu', form);
      await load();
      setModal(false);
    } finally {
      setLoading(false);
    }
  };

  const remove = async id => {
    if (!confirm('¿Eliminar este plato?')) return;
    await api.delete(`/menu/${id}`);
    load();
  };

  const toggle = async item => {
    await api.put(`/menu/${item.id}`, { ...item, disponible: !item.disponible });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold text-dark">Gestión de Menú</h1>
        <button onClick={openNew} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary transition-colors">
          + Nuevo Plato
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              {['Plato', 'Categoría', 'Precio', 'Disponible', 'Acciones'].map(h => (
                <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 flex items-center gap-3">
                  <img src={item.imagen_url} alt={item.nombre} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-semibold text-dark">{item.nombre}</p>
                    <p className="text-xs text-gray-400 truncate max-w-xs">{item.descripcion}</p>
                  </div>
                </td>
                <td className="px-4 py-3 capitalize text-gray-600">{item.categoria}</td>
                <td className="px-4 py-3 font-semibold text-primary">S/ {Number(item.precio).toFixed(2)}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toggle(item)}
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${item.disponible ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.disponible ? 'Activo' : 'Inactivo'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(item)} className="text-blue-500 hover:underline text-xs">Editar</button>
                    <button onClick={() => remove(item.id)} className="text-red-500 hover:underline text-xs">Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6">
            <h2 className="font-heading text-xl font-bold mb-4">{editing ? 'Editar' : 'Nuevo'} Plato</h2>
            <form onSubmit={save} className="space-y-3">
              <input placeholder="Nombre *" value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} required
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <textarea placeholder="Descripción" value={form.descripcion} onChange={e => setForm(f => ({ ...f, descripcion: e.target.value }))} rows={2}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Precio *" type="number" step="0.01" value={form.precio} onChange={e => setForm(f => ({ ...f, precio: e.target.value }))} required
                  className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                <select value={form.categoria} onChange={e => setForm(f => ({ ...f, categoria: e.target.value }))}
                  className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  {['entradas', 'platos', 'postres', 'bebidas'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <input placeholder="URL Imagen" value={form.imagen_url} onChange={e => setForm(f => ({ ...f, imagen_url: e.target.value }))}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.disponible} onChange={e => setForm(f => ({ ...f, disponible: e.target.checked }))} />
                Disponible
              </label>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-300 py-2 rounded-lg text-sm hover:bg-gray-50">Cancelar</button>
                <button type="submit" disabled={loading} className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-secondary disabled:opacity-60">
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
