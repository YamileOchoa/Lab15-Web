-- Script de datos de prueba para Mini Marketplace
-- Ejecutar después de que el servidor haya creado las tablas

-- Categorías
INSERT INTO categories (nombre, createdAt, updatedAt) VALUES
('Electrónica', NOW(), NOW()),
('Ropa', NOW(), NOW()),
('Hogar', NOW(), NOW()),
('Deportes', NOW(), NOW()),
('Libros', NOW(), NOW());

-- Productos
INSERT INTO products (nombre, precio, descripcion, imageUrl, CategoryId, createdAt, updatedAt) VALUES
('Laptop HP Pavilion 15', 2499.90, 'Laptop con procesador Intel Core i5, 16GB RAM, 512GB SSD', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 1, NOW(), NOW()),
('Smartphone Samsung Galaxy A54', 1299.90, 'Pantalla AMOLED 6.4", cámara 50MP, batería 5000mAh', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', 1, NOW(), NOW()),
('Auriculares Sony WH-1000XM5', 899.90, 'Cancelación de ruido activa, 30h de batería, sonido Hi-Res', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 1, NOW(), NOW()),
('Polo Adidas Essentials', 89.90, 'Polo deportivo de algodón 100%, disponible en varios colores', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', 2, NOW(), NOW()),
('Zapatillas Nike Air Max 270', 459.90, 'Zapatillas con tecnología Air Max, suela de espuma reactiva', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 2, NOW(), NOW()),
('Cafetera Nespresso Vertuo', 349.90, 'Cafetera de cápsulas con tecnología centrifusion, 5 tamaños', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 3, NOW(), NOW()),
('Set de sábanas premium', 129.90, 'Sábanas de algodón egipcio 400 hilos, set para 2 plazas', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', 3, NOW(), NOW()),
('Bicicleta de montaña Trek', 1899.90, 'Bicicleta 29", marco de aluminio, 21 velocidades Shimano', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 4, NOW(), NOW()),
('Mancuernas ajustables 20kg', 249.90, 'Set de mancuernas ajustables de 2 a 20kg, material antideslizante', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', 4, NOW(), NOW()),
('Clean Code - Robert Martin', 89.90, 'Guía práctica para escribir código limpio y mantenible', 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 5, NOW(), NOW());

-- Usuarios (contraseña: Admin123! y Customer123!)
-- Las contraseñas están hasheadas con bcrypt
-- Admin: admin@marketplace.com / Admin123!
-- Customer: cliente@marketplace.com / Customer123!
INSERT INTO users (nombre, email, password, rol, createdAt, updatedAt) VALUES
('Administrador', 'admin@marketplace.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN', NOW(), NOW()),
('Cliente Demo', 'cliente@marketplace.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'CUSTOMER', NOW(), NOW());

-- NOTA: El hash anterior corresponde a "password" (bcrypt).
-- Para producción, usa contraseñas seguras registrándote via POST /api/auth/register
