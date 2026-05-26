import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FOTOS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', cat: 'ambiente', alt: 'Interior del restaurante' },
  { id: 2, src: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=800', cat: 'platos', alt: 'Ceviche clásico' },
  { id: 3, src: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800', cat: 'platos', alt: 'Lomo saltado' },
  { id: 4, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', cat: 'ambiente', alt: 'Ambiente del local' },
  { id: 5, src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800', cat: 'platos', alt: 'Ají de gallina' },
  { id: 6, src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800', cat: 'platos', alt: 'Postre peruano' },
  { id: 7, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', cat: 'eventos', alt: 'Evento especial' },
  { id: 8, src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800', cat: 'platos', alt: 'Chicha morada' },
  { id: 9, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800', cat: 'ambiente', alt: 'Mesa lista' },
  { id: 10, src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800', cat: 'eventos', alt: 'Evento corporativo' },
  { id: 11, src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800', cat: 'platos', alt: 'Suspiro limeño' },
  { id: 12, src: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800', cat: 'platos', alt: 'Causa limeña' },
];

const CATS = [
  { key: 'all', label: 'Todas' },
  { key: 'platos', label: 'Platos' },
  { key: 'ambiente', label: 'Ambiente' },
  { key: 'eventos', label: 'Eventos' },
];

export default function Galeria() {
  const [cat, setCat] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filtered = cat === 'all' ? FOTOS : FOTOS.filter(f => f.cat === cat);

  return (
    <main className="pt-20 min-h-screen bg-cream">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="font-heading text-5xl font-bold mb-3">Galería</h1>
        <p className="text-orange-200">Descubre nuestra atmósfera y nuestros platos</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          {CATS.map(c => (
            <button key={c.key} onClick={() => setCat(c.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${cat === c.key ? 'bg-primary text-white' : 'bg-white border hover:bg-primary hover:text-white'}`}>
              {c.label}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map(f => (
              <motion.div
                key={f.id} layout
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
                onClick={() => setLightbox(f)}
              >
                <img
                  src={f.src} alt={f.alt} loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity">🔍</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-4 right-4 text-white text-3xl hover:text-accent" onClick={() => setLightbox(null)}>✕</button>
            <motion.img
              initial={{ scale: 0.8 }} animate={{ scale: 1 }}
              src={lightbox.src} alt={lightbox.alt}
              className="max-h-[85vh] max-w-full rounded-xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
