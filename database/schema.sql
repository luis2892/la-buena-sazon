CREATE DATABASE IF NOT EXISTS la_buena_sazon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE la_buena_sazon;

CREATE TABLE IF NOT EXISTS menus (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio DECIMAL(10,2) NOT NULL,
  categoria ENUM('entradas','platos','postres','bebidas') NOT NULL,
  imagen_url VARCHAR(255),
  disponible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  telefono VARCHAR(15),
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  personas INT NOT NULL,
  mensaje TEXT,
  estado ENUM('pendiente','confirmada','completada','cancelada') DEFAULT 'pendiente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Datos demo
INSERT INTO menus (nombre, descripcion, precio, categoria, imagen_url) VALUES
('Ceviche Clásico', 'Fresco ceviche de pescado con ají amarillo, limón y canchita', 28.00, 'entradas', 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400'),
('Causa Limeña', 'Causa de papa amarilla rellena de pollo o atún con mayonesa y ají', 22.00, 'entradas', 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400'),
('Anticuchos de Corazón', 'Corazón de res marinado en ají panca a la brasa con papas', 25.00, 'entradas', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400'),
('Lomo Saltado', 'Clásico salteado de lomo fino con tomate, cebolla y papas fritas', 45.00, 'platos', 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400'),
('Ají de Gallina', 'Pollo deshilachado en cremosa salsa de ají amarillo con arroz y papa', 38.00, 'platos', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400'),
('Arroz con Leche', 'Cremoso arroz con leche perfumado con canela y clavo de olor', 15.00, 'postres', 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400'),
('Suspiro Limeño', 'Tradicional postre de manjar blanco con merengue de vino oporto', 18.00, 'postres', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400'),
('Chicha Morada', 'Refrescante bebida de maíz morado con frutas y especias', 12.00, 'bebidas', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400'),
('Emoliente', 'Bebida caliente de hierbas medicinales con linaza y cebada', 10.00, 'bebidas', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400');
