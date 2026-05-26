import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ open, onClose }) {
  const { cart, dispatch, total } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-80 bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-heading text-xl font-bold text-primary">Mi Pedido</h2>
              <button onClick={onClose} className="p-2 hover:text-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <p className="text-gray-400 text-center mt-10">Tu carrito está vacío</p>
              ) : cart.map(item => (
                <div key={item.id} className="flex items-center gap-3 border rounded-lg p-3">
                  <img src={item.imagen_url} alt={item.nombre} className="w-14 h-14 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.nombre}</p>
                    <p className="text-primary font-bold text-sm">S/ {item.precio.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-primary hover:text-white text-sm font-bold"
                    >−</button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}
                      className="w-6 h-6 rounded-full bg-gray-100 hover:bg-primary hover:text-white text-sm font-bold"
                    >+</button>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t">
                <div className="flex justify-between font-bold text-lg mb-4">
                  <span>Total</span>
                  <span className="text-primary">S/ {total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition-colors">
                  Confirmar Pedido
                </button>
                <button onClick={() => dispatch({ type: 'CLEAR' })} className="w-full mt-2 text-sm text-gray-400 hover:text-red-500">
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
