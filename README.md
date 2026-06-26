# Mini Marketplace — GLAB-S15

**Alumna:** Yamile Ochoa Marin
**Repositorio:** Lab15-Web

Aplicación fullstack: **Node.js (Express + Sequelize)** + **Next.js (TypeScript + Tailwind CSS)**

---

## 🚀 Cómo ejecutar

### Backend

```bash
cd backend-marketplace
npm install
# El archivo .env ya está configurado con las credenciales de Railway
npm run dev
```

Servidor en: http://localhost:3001

### Frontend

```bash
cd frontend-marketplace
npm install
npm run dev
```

Frontend en: http://localhost:3000

---

## 🗄️ Base de datos

Sequelize crea las tablas automáticamente al iniciar el servidor con `sync({ alter: true })`. No necesitas correr ningún script SQL manualmente.

---

## 👥 Credenciales de prueba

Después de levantar el backend, crea los usuarios con estos comandos:

```bash
# Registrar CUSTOMER
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Yamile Ochoa Marin","email":"cliente@test.com","password":"Cliente123!","rol":"CUSTOMER"}'

# Registrar ADMIN
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Yamile Ochoa Marin","email":"admin2@test.com","password":"Admin123!","rol":"ADMIN"}'
```

### Credenciales para el informe

| Rol      | Email            | Contraseña  |
| -------- | ---------------- | ----------- |
| CUSTOMER | cliente@test.com | Cliente123! |
| ADMIN    | admin2@test.com  | Admin123!   |

---

## 📋 Endpoints del Backend

| Método | Ruta               | Acceso  |
| ------ | ------------------ | ------- |
| POST   | /api/auth/register | Público |
| POST   | /api/auth/login    | Público |
| GET    | /api/products      | Público |
| GET    | /api/products/:id  | Público |
| POST   | /api/products      | ADMIN   |
| PUT    | /api/products/:id  | ADMIN   |
| DELETE | /api/products/:id  | ADMIN   |
| GET    | /api/categories    | Público |
| POST   | /api/categories    | ADMIN   |

---

## 📄 Páginas del Frontend

| Ruta           | Descripción                                 | Acceso  |
| -------------- | ------------------------------------------- | ------- |
| /              | Lista de productos con filtro por categoría | Todos   |
| /products/[id] | Detalle de producto                         | Todos   |
| /login         | Inicio de sesión                            | Público |
| /register      | Registro de usuario                         | Público |
| /admin         | CRUD de productos                           | ADMIN   |

---

## 🚢 Despliegue

- **Backend → Render**: Subir `backend-marketplace` como Web Service
- **Frontend → Vercel**: Subir `frontend-marketplace`
- Actualizar `NEXT_PUBLIC_API_URL` en Vercel con la URL de Render
- Agregar la URL de Vercel a `FRONTEND_URL` en las variables de entorno de Render
