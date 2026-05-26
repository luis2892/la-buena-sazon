import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400',
    title: 'Sabores que enamoran',
    sub: 'Cocina peruana auténtica en cada plato',
  },
  {
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400',
    title: 'Tradición y sabor',
    sub: 'Recetas familiares con ingredientes frescos',
  },
  {
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400',
    title: 'Vive la experiencia',
    sub: 'Reserva tu mesa y disfruta el mejor ambiente',
  },
];

const horarios = [
  { dia: 'Lunes – Viernes', hora: '12:00 – 22:00' },
  { dia: 'Sábado', hora: '11:00 – 23:00' },
  { dia: 'Domingo', hora: '11:00 – 21:00' },
];

const highlights = [
  { icon: '🍽️', title: 'Cocina Auténtica', desc: 'Recetas tradicionales peruanas transmitidas por generaciones' },
  { icon: '🥬', title: 'Ingredientes Frescos', desc: 'Seleccionamos los mejores insumos del mercado cada día' },
  { icon: '👨‍🍳', title: 'Chef Especializado', desc: 'Nuestro equipo tiene más de 15 años de experiencia culinaria' },
  { icon: '🏠', title: 'Ambiente Acogedor', desc: 'Un espacio perfecto para compartir en familia o en pareja' },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      {/* Hero Slider */}
      <section className="relative h-screen overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        ))}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
          <motion.h1
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-7xl font-bold mb-4 text-shadow"
          >
            {slides[current].title}
          </motion.h1>
          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl mb-8 text-gray-200"
          >
            {slides[current].sub}
          </motion.p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link to="/menu" className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Ver Menú
            </Link>
            <Link to="/reservas" className="border-2 border-white text-white hover:bg-white hover:text-dark px-8 py-3 rounded-full font-semibold transition-colors">
              Reservar Mesa
            </Link>
          </div>
        </div>
        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-colors ${i === current ? 'bg-accent' : 'bg-white/50'}`} />
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-heading text-4xl text-center text-primary mb-12"
          >
            ¿Por qué elegirnos?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <span className="text-5xl block mb-4">{h.icon}</span>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{h.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platos destacados */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-heading text-4xl text-center text-primary mb-3">Nuestros Platos Destacados</h2>
          <p className="text-center text-gray-500 mb-12">Sabores que han conquistado a miles de comensales</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600', name: 'Ceviche Clásico', price: 'S/ 28' },
              { img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600', name: 'Lomo Saltado', price: 'S/ 45' },
              { img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', name: 'Ají de Gallina', price: 'S/ 38' },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="overflow-hidden h-56">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <h3 className="font-heading font-bold text-dark">{p.name}</h3>
                  <span className="text-primary font-bold">{p.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menu" className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-semibold transition-colors inline-block">
              Ver Menú Completo
            </Link>
          </div>
        </div>
      </section>

      {/* Horarios */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl font-bold mb-10">Horarios de Atención</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {horarios.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white/10 rounded-xl p-6 backdrop-blur-sm"
              >
                <p className="font-semibold text-accent mb-1">{h.dia}</p>
                <p className="text-2xl font-heading">{h.hora}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/reservas" className="bg-accent text-dark px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition-colors inline-block">
              Hacer una Reserva
            </Link>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="h-96">
        <iframe
          title="Ubicación La Buena Sazón"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.9667!2d-77.0428!3d-12.0464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAyJzQ3LjAiUyA3N8KwMDInMzQuMSJX!5e0!3m2!1ses!2spe!4v1"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
        />
      </section>
    </main>
  );
}
