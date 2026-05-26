import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminLogin from './admin/AdminLogin';
import AdminMenu from './admin/AdminMenu';
import AdminReservations from './admin/AdminReservations';

function AdminLayout({ children }) {
  const { logout } = useAuth();
  const loc = useLocation();

  const navLinks = [
    { to: '/admin/menu', label: '🍽️ Menú' },
    { to: '/admin/reservas', label: '📅 Reservas' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-56 bg-primary text-white flex flex-col">
        <div className="p-5 border-b border-white/20">
          <p className="font-heading font-bold text-lg">La Buena Sazón</p>
          <p className="text-xs text-orange-200 mt-0.5">Panel Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navLinks.map(l => (
            <Link key={l.to} to={l.to}
              className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${loc.pathname.startsWith(l.to) ? 'bg-white/20' : 'hover:bg-white/10'}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/20">
          <Link to="/" className="block text-xs text-orange-200 mb-2 hover:text-white">← Ver sitio</Link>
          <button onClick={logout} className="w-full text-sm bg-white/10 hover:bg-white/20 py-2 rounded-lg transition-colors">
            Cerrar sesión
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
}

export default function Admin() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route path="menu" element={<ProtectedRoute><AdminLayout><AdminMenu /></AdminLayout></ProtectedRoute>} />
      <Route path="reservas" element={<ProtectedRoute><AdminLayout><AdminReservations /></AdminLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/admin/menu" replace />} />
    </Routes>
  );
}
