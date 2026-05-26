import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const team = [
  { name: 'Chef Roberto Quispe', role: 'Chef Principal', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400', desc: '15 años de experiencia en cocina peruana y fusión.' },
  { name: 'María Flores', role: 'Chef Pastelera', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400', desc: 'Especialista en postres tradicionales y modernos.' },
  { name: 'Carlos Mendoza', role: 'Sommelier', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', desc: 'Experto en maridaje y bebidas peruanas.' },
];

export default function SobreNosotros() {
  return (
    <main className="pt-20 min-h-screen bg-cream">
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="font-heading text-5xl font-bold mb-3">Sobre Nosotros</h1>
        <p className="text-orange-200">Nuestra historia, valores y equipo</p>
      </div>

      {/* Historia */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-4xl text-primary mb-6">Nuestra Historia</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              La Buena Sazón nació en 2008 del sueño de la familia Quispe: llevar los sabores más auténticos de la cocina peruana a la mesa de cada comensal. Empezamos como un pequeño local en San Miguel y hoy somos uno de los restaurantes más queridos de Lima.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nuestra filosofía es simple: ingredientes frescos, recetas de generaciones y un servicio que te haga sentir como en casa. Cada plato cuenta una historia, cada sabor es un recuerdo.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Hemos recibido el Premio Sabor Peruano por tres años consecutivos y somos reconocidos por mantener la tradición culinaria sin sacrificar la innovación.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700" alt="Interior restaurante"
              className="rounded-2xl shadow-xl w-full h-80 object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl font-bold mb-4">Nuestra Filosofía</h2>
          <p className="text-orange-200 text-lg italic">
            "La cocina peruana es el alma de nuestra cultura. Cada plato es un abrazo, una conversación, un recuerdo. Cocinamos con amor para que cada visita sea una experiencia que perdure."
          </p>
          <p className="mt-4 text-orange-300 font-semibold">— Chef Roberto Quispe</p>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-heading text-4xl text-primary text-center mb-12">Nuestro Equipo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md text-center group">
                <div className="overflow-hidden h-56">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-dark text-lg">{m.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-2">{m.role}</p>
                  <p className="text-gray-500 text-sm">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream text-center">
        <h2 className="font-heading text-3xl text-dark mb-4">¿Listo para vivir la experiencia?</h2>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/reservas" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-secondary transition-colors">
            Reservar Mesa
          </Link>
          <Link to="/menu" className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-colors">
            Ver Menú
          </Link>
        </div>
      </section>
    </main>
  );
}
