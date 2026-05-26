import { useState } from 'react';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import api from '../lib/api';

const HORAS = ['12:00', '13:00', '14:00', '15:00', '19:00', '20:00', '21:00', '21:30'];

const INIT = { nombre: '', email: '', telefono: '', hora: '', personas: 2, mensaje: '' };

export default function Reservas() {
  const [form, setForm] = useState(INIT);
  const [fecha, setFecha] = useState(null);
  const [status, setStatus] = useState(null); // 'loading' | 'ok' | 'error'

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (!fecha || !form.hora) return;
    setStatus('loading');
    try {
      await api.post('/reservations', {
        ...form,
        fecha: fecha.toISOString().split('T')[0],
      });
      setStatus('ok');
      setForm(INIT);
      setFecha(null);
    } catch {
      setStatus('error');
    }
  };

  const isWeekday = d => d.getDay() !== 0 || true; // abrir todos los días

  return (
    <main className="pt-20 min-h-screen bg-cream">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="font-heading text-5xl font-bold mb-3">Reserva tu Mesa</h1>
        <p className="text-orange-200">Asegura tu espacio para vivir una experiencia única</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="font-heading text-3xl text-primary mb-6">Información</h2>
          <div className="space-y-4 text-gray-600">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📍</span>
              <div><p className="font-semibold text-dark">Ubicación</p><p>Av. La Marina 1234, San Miguel, Lima</p></div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🕐</span>
              <div>
                <p className="font-semibold text-dark">Horarios</p>
                <p>Lun – Vie: 12:00 – 22:00</p>
                <p>Sáb: 11:00 – 23:00</p>
                <p>Dom: 11:00 – 21:00</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📞</span>
              <div><p className="font-semibold text-dark">Teléfono</p><p>+51 987 654 321</p></div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✉️</span>
              <div><p className="font-semibold text-dark">Email</p><p>reservas@labbuenasazon.com</p></div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-200">
            <p className="text-sm text-orange-800">
              <strong>Nota:</strong> Las reservas se confirman dentro de las siguientes 2 horas. Para grupos de más de 10 personas, contacta directamente por teléfono.
            </p>
          </div>
        </motion.div>

        {/* Formulario */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          {status === 'ok' ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <span className="text-6xl block mb-4">✅</span>
              <h3 className="font-heading text-2xl text-green-700 mb-2">¡Reserva Enviada!</h3>
              <p className="text-green-600 mb-6">Hemos recibido tu solicitud. Te confirmaremos por email en breve.</p>
              <button onClick={() => setStatus(null)} className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-secondary transition-colors">
                Nueva Reserva
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="bg-white rounded-2xl shadow-lg p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-semibold text-dark block mb-1">Nombre completo *</label>
                  <input name="nombre" value={form.nombre} onChange={change} required
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-dark block mb-1">Email *</label>
                  <input name="email" type="email" value={form.email} onChange={change} required
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-dark block mb-1">Teléfono</label>
                  <input name="telefono" value={form.telefono} onChange={change}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-dark block mb-1">Fecha *</label>
                  <DatePicker
                    selected={fecha}
                    onChange={setFecha}
                    minDate={new Date()}
                    filterDate={isWeekday}
                    dateFormat="dd/MM/yyyy"
                    placeholderText="Seleccionar fecha"
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-dark block mb-1">Hora *</label>
                  <select name="hora" value={form.hora} onChange={change} required
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="">Seleccionar</option>
                    {HORAS.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-semibold text-dark block mb-1">Número de personas *</label>
                  <input name="personas" type="number" min={1} max={20} value={form.personas} onChange={change} required
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="col-span-2">
                  <label className="text-sm font-semibold text-dark block mb-1">Mensaje o petición especial</label>
                  <textarea name="mensaje" value={form.mensaje} onChange={change} rows={3}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
                </div>
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm">Error al enviar. Inténtalo de nuevo o llámanos.</p>
              )}

              <button type="submit" disabled={status === 'loading'}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition-colors disabled:opacity-60">
                {status === 'loading' ? 'Enviando...' : 'Confirmar Reserva'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
