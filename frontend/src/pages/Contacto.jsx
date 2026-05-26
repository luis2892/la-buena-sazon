import { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../lib/api';

const INIT = { nombre: '', email: '', telefono: '', asunto: '', mensaje: '' };

export default function Contacto() {
  const [form, setForm] = useState(INIT);
  const [status, setStatus] = useState(null);

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post('/contact', form);
      setStatus('ok');
      setForm(INIT);
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="pt-20 min-h-screen bg-cream">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="font-heading text-5xl font-bold mb-3">Contacto</h1>
        <p className="text-orange-200">Estamos para ayudarte</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Info */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="font-heading text-3xl text-primary mb-8">Encuéntranos</h2>
          <div className="space-y-6">
            {[
              { icon: '📍', title: 'Dirección', lines: ['Av. La Marina 1234', 'San Miguel, Lima - Perú'] },
              { icon: '📞', title: 'Teléfono', lines: ['+51 987 654 321', '+51 01 234 5678'] },
              { icon: '✉️', title: 'Email', lines: ['info@labbuenasazon.com', 'reservas@labbuenasazon.com'] },
              { icon: '🕐', title: 'Horarios', lines: ['Lun–Vie: 12:00–22:00', 'Sáb: 11:00–23:00', 'Dom: 11:00–21:00'] },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-dark mb-1">{item.title}</p>
                  {item.lines.map((l, j) => <p key={j} className="text-gray-500 text-sm">{l}</p>)}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="font-heading font-semibold text-dark mb-3">Síguenos</h3>
            <div className="flex gap-3">
              {[['Facebook', '#'], ['Instagram', '#'], ['TikTok', '#']].map(([name, href]) => (
                <a key={name} href={href} className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-secondary transition-colors">
                  {name}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Formulario */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          {status === 'ok' ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <span className="text-6xl block mb-4">✅</span>
              <h3 className="font-heading text-2xl text-green-700 mb-2">¡Mensaje Enviado!</h3>
              <p className="text-green-600 mb-6">Te responderemos en menos de 24 horas.</p>
              <button onClick={() => setStatus(null)} className="bg-primary text-white px-6 py-2 rounded-full font-semibold">Nuevo Mensaje</button>
            </div>
          ) : (
            <form onSubmit={submit} className="bg-white rounded-2xl shadow-lg p-8 space-y-4">
              <h2 className="font-heading text-2xl text-primary mb-2">Envíanos un Mensaje</h2>
              {[
                { name: 'nombre', label: 'Nombre completo', type: 'text', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'telefono', label: 'Teléfono', type: 'tel', required: false },
                { name: 'asunto', label: 'Asunto', type: 'text', required: true },
              ].map(f => (
                <div key={f.name}>
                  <label className="text-sm font-semibold text-dark block mb-1">{f.label} {f.required && '*'}</label>
                  <input name={f.name} type={f.type} value={form[f.name]} onChange={change} required={f.required}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              ))}
              <div>
                <label className="text-sm font-semibold text-dark block mb-1">Mensaje *</label>
                <textarea name="mensaje" value={form.mensaje} onChange={change} required rows={4}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              </div>
              {status === 'error' && <p className="text-red-500 text-sm">Error al enviar. Inténtalo de nuevo.</p>}
              <button type="submit" disabled={status === 'loading'}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition-colors disabled:opacity-60">
                {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Mapa */}
      <div className="h-80">
        <iframe title="Mapa" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.9667!2d-77.0428!3d-12.0464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAyJzQ3LjAiUyA3N8KwMDInMzQuMSJX!5e0!3m2!1ses!2spe!4v1"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
      </div>
    </main>
  );
}
