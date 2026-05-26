import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading text-xl font-bold text-accent mb-3">La Buena Sazón</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Cocina peruana auténtica con los mejores sabores de nuestra tierra. Tradición, sabor y calidez en cada plato.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-3 text-accent">Navegación</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {[['/', 'Inicio'], ['/menu', 'Menú'], ['/reservas', 'Reservas'], ['/galeria', 'Galería'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto']].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-accent transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-3 text-accent">Horarios</h4>
          <ul className="text-sm text-gray-400 space-y-1">
            <li>Lunes – Viernes: 12:00 – 22:00</li>
            <li>Sábado: 11:00 – 23:00</li>
            <li>Domingo: 11:00 – 21:00</li>
          </ul>
          <div className="mt-4 flex gap-3">
            {['facebook', 'instagram', 'tiktok'].map(s => (
              <a key={s} href="#" className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold uppercase">
                {s[0]}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center text-gray-500 text-xs py-4">
        © {new Date().getFullYear()} La Buena Sazón. Todos los derechos reservados.
      </div>
    </footer>
  );
}
