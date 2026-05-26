import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import api from '../lib/api';

const CATEGORIES = [
  { key: 'all', label: 'Todos' },
  { key: 'entradas', label: 'Entradas' },
  { key: 'platos', label: 'Platos' },
  { key: 'postres', label: 'Postres' },
  { key: 'bebidas', label: 'Bebidas' },
];

function useDebounce(val, delay) {
  const [d, setD] = useState(val);
  useEffect(() => {
    const t = setTimeout(() => setD(val), delay);
    return () => clearTimeout(t);
  }, [val, delay]);
  return d;
}

export default function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const { dispatch } = useCart();
  const [added, setAdded] = useState({});

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    api.get('/menu')
      .then(r => setItems(r.data))
      .catch(() => setItems(DEMO_ITEMS))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return items.filter(item => {
      const matchCat = category === 'all' || item.categoria === category;
      const matchSearch = item.nombre.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        (item.descripcion || '').toLowerCase().includes(debouncedSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [items, category, debouncedSearch]);

  const handleAdd = (item) => {
    dispatch({ type: 'ADD', item });
    setAdded(a => ({ ...a, [item.id]: true }));
    setTimeout(() => setAdded(a => ({ ...a, [item.id]: false })), 1500);
  };

  return (
    <main className="pt-20 min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="font-heading text-5xl font-bold mb-3">Nuestro Menú</h1>
        <p className="text-orange-200">Descubre los sabores auténticos de la cocina peruana</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Filtros + búsqueda */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(c => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  category === c.key ? 'bg-primary text-white' : 'bg-white text-dark hover:bg-primary hover:text-white border'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Buscar plato..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded-full px-4 py-2 text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
                >
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={item.imagen_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'}
                      alt={item.nombre}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 right-2 bg-primary/90 text-white text-xs px-2 py-1 rounded-full capitalize">
                      {item.categoria}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-dark mb-1">{item.nombre}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2">{item.descripcion}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold text-lg">S/ {Number(item.precio).toFixed(2)}</span>
                      <button
                        onClick={() => handleAdd(item)}
                        className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${
                          added[item.id] ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-secondary'
                        }`}
                      >
                        {added[item.id] ? '✓ Añadido' : '+ Añadir'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-lg">No se encontraron platos</p>
          </div>
        )}
      </div>
    </main>
  );
}

const DEMO_ITEMS = [
  { id: 1, nombre: 'Ceviche Clásico', descripcion: 'Fresco ceviche de pescado con ají amarillo, limón y canchita', precio: 28, categoria: 'entradas', imagen_url: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400' },
  { id: 2, nombre: 'Causa Limeña', descripcion: 'Causa de papa amarilla rellena de pollo o atún', precio: 22, categoria: 'entradas', imagen_url: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400' },
  { id: 3, nombre: 'Anticuchos', descripcion: 'Corazón de res marinado a la brasa con papas', precio: 25, categoria: 'entradas', imagen_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400' },
  { id: 4, nombre: 'Lomo Saltado', descripcion: 'Clásico salteado de lomo fino con tomate, cebolla y papas', precio: 45, categoria: 'platos', imagen_url: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400' },
  { id: 5, nombre: 'Ají de Gallina', descripcion: 'Pollo en cremosa salsa de ají amarillo con arroz y papa', precio: 38, categoria: 'platos', imagen_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
  { id: 6, nombre: 'Arroz con Leche', descripcion: 'Cremoso arroz perfumado con canela y clavo de olor', precio: 15, categoria: 'postres', imagen_url: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
  { id: 7, nombre: 'Suspiro Limeño', descripcion: 'Postre de manjar blanco con merengue de vino oporto', precio: 18, categoria: 'postres', imagen_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
  { id: 8, nombre: 'Chicha Morada', descripcion: 'Bebida de maíz morado con frutas y especias', precio: 12, categoria: 'bebidas', imagen_url: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },
];
