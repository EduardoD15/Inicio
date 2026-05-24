# Auth Backend — Node.js + Express + MySQL

Backend de autenticación con las mejores prácticas: **MVC**, **Repository Pattern** y principios **SOLID**.

---

## Arquitectura

```
src/
├── config/
│   ├── database.js        # Conexión MySQL (Singleton + Pool)
│   └── migrate.js         # Script para crear tablas
├── controllers/
│   └── authController.js  # Solo maneja HTTP (req/res)
├── services/
│   └── authService.js     # Lógica de negocio
├── repositories/
│   └── userRepository.js  # Acceso a BD (todo el SQL aquí)
├── models/
│   └── User.js            # Entidad de dominio
├── middleware/
│   └── errorHandler.js    # Manejo global de errores
├── routes/
│   └── authRoutes.js      # Definición de rutas
├── validators/
│   └── authValidators.js  # Validaciones de entrada
└── utils/
    ├── apiResponse.js     # Respuestas HTTP estandarizadas
    └── logger.js          # Winston logger
```

### Principios aplicados
| Principio | Dónde |
|-----------|-------|
| **S** — Single Responsibility | Cada clase tiene una sola responsabilidad |
| **O** — Open/Closed | Servicios extensibles sin modificarlos |
| **D** — Dependency Inversion | Servicios dependen de repositorios abstractos |
| **Repository Pattern** | Todo el SQL está en `repositories/` |
| **MVC** | Model → Repository, View → ApiResponse, Controller → Controller |

---

## Setup rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
# Edita .env si necesitas cambiar algo
```

### 3. Levantar MySQL con Docker (la opción más rápida)
```bash
docker-compose up -d
```
> MySQL estará disponible en `localhost:3307` en segundos.

### 4. Crear las tablas
```bash
npm run db:migrate
```

### 5. Arrancar el servidor
```bash
npm run dev        # Desarrollo (auto-reload)
npm start          # Producción
```

---

## Endpoints

### `GET /health`
Verifica que el servidor y la BD estén funcionando.

**Respuesta:**
```json
{ "success": true, "status": "OK", "db": "connected" }
```

---

### `POST /api/auth/register`
Registra un nuevo usuario.

**Body:**
```json
{
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "MiPassword1"
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "user": {
      "id": "uuid-...",
      "name": "Juan Pérez",
      "email": "juan@ejemplo.com",
      "isActive": true,
      "createdAt": "2024-..."
    },
    "accessToken": "eyJ...",
    "refreshToken": "eyJ..."
  }
}
```

**Errores posibles:**
- `400` — Datos de entrada inválidos
- `409` — El email ya está registrado
- `429` — Demasiados intentos (rate limit)

---

## Lo que viene (login, refresh, logout)

Próximos endpoints a implementar:
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET  /api/auth/me` (con middleware JWT)
