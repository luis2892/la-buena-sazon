# La Buena Sazón 🍽️

Sitio web multipágina para restaurante de cocina peruana. Incluye frontend en React, backend REST en Node.js y base de datos MySQL.

## Tecnologías

**Frontend:** React 18 · Vite · Tailwind CSS · Framer Motion · React Router  
**Backend:** Node.js · Express · Sequelize · MySQL  
**Extras:** JWT Auth · Nodemailer · React DatePicker

## Estructura

```
la-buena-sazon/
├── frontend/          # React + Vite
├── backend/           # Node.js + Express
└── database/          # Schema SQL + datos demo
```

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Home con hero slider, platos destacados, horarios y mapa |
| `/menu` | Menú con filtros por categoría, búsqueda y carrito |
| `/reservas` | Formulario de reservas con calendario interactivo |
| `/galeria` | Galería con lightbox y filtros |
| `/nosotros` | Historia, filosofía y equipo |
| `/contacto` | Formulario de contacto y mapa |
| `/admin` | Panel CRUD (menú + reservas) protegido con JWT |

## Instalación

### Base de datos
```bash
mysql -u root -p < database/schema.sql
```

### Backend
```bash
cd backend
cp .env.example .env
# Edita .env con tus credenciales
npm install
npm run dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Variables de entorno

### Backend (`backend/.env`)
```
DB_HOST=localhost
DB_NAME=la_buena_sazon
DB_USER=root
DB_PASSWORD=tu_password

JWT_SECRET=tu_secreto_jwt
PORT=5000

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu@gmail.com
EMAIL_PASS=tu_app_password

ADMIN_EMAIL=admin@tudominio.com
ADMIN_PASSWORD=tu_password_admin
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

```
GET    /api/menu                   Listar platos
GET    /api/menu/:id               Obtener plato
GET    /api/menu?category=entradas Filtrar por categoría
POST   /api/menu                   Crear plato (admin)
PUT    /api/menu/:id               Editar plato (admin)
DELETE /api/menu/:id               Eliminar plato (admin)

POST   /api/reservations           Crear reserva
GET    /api/reservations           Listar reservas (admin)
PUT    /api/reservations/:id       Actualizar estado (admin)
DELETE /api/reservations/:id       Cancelar reserva (admin)

POST   /api/contact                Enviar mensaje de contacto
POST   /api/auth/login             Login admin → JWT
```

## Deploy

### Frontend → Vercel
```bash
cd frontend
npm run build
# Conectar repo a Vercel, build command: npm run build, output: dist
```

### Backend → Hostinger (Node.js)
```bash
# Subir archivos backend/
# Instalar PM2: npm install -g pm2
pm2 start server.js --name la-buena-sazon
# Configurar Nginx reverse proxy al puerto 5000
```

## Colores

| Token | Hex | Uso |
|-------|-----|-----|
| `primary` | `#8B4513` | Marrón principal |
| `secondary` | `#D2691E` | Naranja |
| `accent` | `#FFD700` | Oro / highlights |
| `cream` | `#FEFEF8` | Fondo |
