# 🐾 Pet Incident Backend

Backend API REST para sistema de gestión de incidentes de mascotas (pérdidas y adopciones).

## 📋 Stack Tecnológico

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Base de datos:** MongoDB Atlas
- **Autenticación:** JWT (JSON Web Tokens)
- **Validación:** express-validator
- **Seguridad:** Helmet, CORS, Rate Limiting

## 🏗️ Patrones de Diseño Implementados

1. **Singleton Pattern:** Conexión única a MongoDB
2. **Controller Pattern:** Separación de lógica de negocio
3. **Repository Pattern:** Abstracción de acceso a datos
4. **Middleware Pattern:** Chain of Responsibility para autenticación
5. **Active Record Pattern:** Métodos en modelos de Mongoose

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de MongoDB (Singleton)
│   ├── controllers/
│   │   ├── auth.controller.js   # Lógica de autenticación
│   │   ├── incident.controller.js # Lógica de incidentes
│   │   └── user.controller.js   # Lógica de usuarios
│   ├── middleware/
│   │   ├── auth.middleware.js   # Middleware de autenticación JWT
│   │   └── validation.middleware.js # Middleware de validación
│   ├── models/
│   │   ├── User.model.js        # Modelo de usuario
│   │   └── Incident.model.js    # Modelo de incidente
│   ├── routes/
│   │   ├── auth.routes.js       # Rutas de autenticación
│   │   ├── incident.routes.js   # Rutas de incidentes
│   │   └── user.routes.js       # Rutas de usuarios
│   └── server.js                # Entrada de la aplicación
├── .env                         # Variables de entorno
├── .env.example                 # Ejemplo de variables
├── .gitignore                   # Archivos ignorados
├── Dockerfile                   # Imagen Docker
└── package.json                 # Dependencias
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ instalado
- Cuenta en MongoDB Atlas (ya configurada)
- npm o yarn

### 1. Instalar dependencias

```bash
cd backend
npm install
```

### 2. Configurar variables de entorno

El archivo `.env` ya está creado con la conexión a MongoDB Atlas:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://user21:fortunato12@cluster0.jlud7tm.mongodb.net/pet-incident-app?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=mi-super-secreto-jwt-key-2025-pet-incidents
JWT_EXPIRE=7d
CORS_ORIGIN=*
```

### 3. Iniciar el servidor

#### Modo desarrollo (con nodemon):
```bash
npm run dev
```

#### Modo producción:
```bash
npm start
```

El servidor iniciará en `http://localhost:5000`

## 🐳 Docker

### Iniciar con Docker Compose (desde la raíz del proyecto):

```bash
cd ..
docker-compose up --build
```

### Iniciar solo el contenedor del backend:

```bash
docker build -t pet-incident-backend .
docker run -p 5000:5000 --env-file .env pet-incident-backend
```

## 🧪 Probar la API

### Health Check

```bash
curl http://localhost:5000/api/health
```

Respuesta esperada:
```json
{
  "status": "success",
  "message": "API is running",
  "timestamp": "2025-11-17T10:30:00.000Z"
}
```

### Registrar un usuario

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "123456",
    "fullName": "Usuario Test",
    "phone": "+51987654321"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "123456"
  }'
```

**Importante:** Guarda el `token` que recibes en la respuesta para usarlo en las siguientes peticiones.

### Crear un incidente (requiere autenticación)

```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "lost",
    "petName": "Max",
    "petType": "dog",
    "breed": "Golden Retriever",
    "description": "Perro perdido cerca del parque Kennedy el 15 de noviembre",
    "imageUrls": ["https://ejemplo.com/max.jpg"],
    "latitude": -12.0464,
    "longitude": -77.0428,
    "locationName": "Parque Kennedy, Miraflores, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "test@ejemplo.com"
  }'
```

### Listar todos los incidentes (público)

```bash
curl http://localhost:5000/api/incidents
```

### Buscar incidentes cercanos

```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10"
```

## 📚 Documentación Completa

- **API REST Endpoints:** [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- **Upload de Imágenes:** [UPLOAD_DOCUMENTATION.md](./UPLOAD_DOCUMENTATION.md)
- **Testing Guide:** [TESTING.md](./TESTING.md)

## 🔒 Seguridad

- **JWT:** Autenticación basada en tokens
- **Helmet:** Headers de seguridad HTTP
- **CORS:** Control de acceso entre orígenes
- **Rate Limiting:** Límite de 100 requests cada 15 minutos por IP
- **Password Hashing:** Bcrypt con salt de 10 rounds
- **Validación:** express-validator para validar inputs

## 📊 Modelos de Datos

### User (Usuario)
```javascript
{
  email: String (único),
  password: String (hasheado),
  fullName: String,
  phone: String,
  photoURL: String (opcional),
  role: String (user/admin),
  isActive: Boolean,
  timestamps: true
}
```

### Incident (Incidente)
```javascript
{
  userId: ObjectId (ref: User),
  incidentType: String (lost/adoption),
  petName: String,
  petType: String (dog/cat/other),
  breed: String (opcional),
  description: String,
  imageUrls: [String] (máx. 3),
  location: {
    type: Point,
    coordinates: [longitude, latitude]
  },
  locationName: String,
  contactPhone: String,
  contactEmail: String,
  status: String (active/resolved/closed),
  timestamps: true
}
```

## 🗺️ Búsquedas Geográficas

El backend usa **índices geoespaciales 2dsphere** de MongoDB para búsquedas eficientes de incidentes cercanos.

```javascript
// Buscar dentro de 10km
GET /api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10
```

La respuesta incluye la distancia calculada en kilómetros para cada incidente.

## 🔧 Scripts Disponibles

```json
{
  "start": "node src/server.js",      // Producción
  "dev": "nodemon src/server.js"      // Desarrollo con auto-reload
}
```

## 📈 Características Principales

✅ Autenticación JWT completa (registro, login, verificación)  
✅ CRUD completo de incidentes  
✅ Búsqueda geográfica con MongoDB 2dsphere  
✅ Paginación en listados  
✅ Filtros por tipo, estado, mascota  
✅ **Upload de imágenes con Cloudinary** (optimización automática, CDN global)  
✅ Estadísticas de usuario  
✅ Validación de datos  
✅ Manejo de errores centralizado  
✅ Logging con Morgan  
✅ Rate limiting  
✅ Docker ready  

## 🐛 Troubleshooting

### Error: "MongoDB connection failed"
- Verifica que la URI de MongoDB Atlas sea correcta en `.env`
- Asegúrate de que tu IP esté en la whitelist de MongoDB Atlas
- Verifica tu conexión a internet

### Error: "Port 5000 already in use"
- Cambia el puerto en `.env`: `PORT=5001`
- O mata el proceso que usa el puerto 5000

### Error: "Not authorized, no token provided"
- Asegúrate de incluir el header: `Authorization: Bearer {token}`
- Verifica que el token sea válido y no haya expirado

## 📞 Endpoints Principales

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/health` | Health check | No |
| POST | `/api/auth/register` | Registrar usuario | No |
| POST | `/api/auth/login` | Login | No |
| GET | `/api/auth/me` | Usuario actual | Sí |
| POST | `/api/upload/single` | Upload 1 imagen | Sí |
| POST | `/api/upload/multiple` | Upload hasta 3 imágenes | Sí |
| DELETE | `/api/upload` | Eliminar imagen | Sí |
| POST | `/api/incidents` | Crear incidente | Sí |
| GET | `/api/incidents` | Listar incidentes | No |
| GET | `/api/incidents/nearby` | Incidentes cercanos | No |
| GET | `/api/incidents/:id` | Detalle de incidente | No |
| PUT | `/api/incidents/:id` | Actualizar incidente | Sí (owner) |
| DELETE | `/api/incidents/:id` | Eliminar incidente | Sí (owner) |
| GET | `/api/incidents/user/my-incidents` | Mis incidentes | Sí |
| GET | `/api/users/profile` | Mi perfil | Sí |
| PUT | `/api/users/profile` | Actualizar perfil | Sí |
| GET | `/api/users/stats` | Mis estadísticas | Sí |

## 🚀 Próximos Pasos

1. ✅ Backend funcional con MongoDB Atlas
2. ✅ Upload de imágenes con Cloudinary
3. ⏳ Probar todos los endpoints
4. ⏳ Crear frontend React Native
5. ⏳ Integrar mapas en frontend
6. ⏳ Deploy del backend (Railway, Render, o Vercel)

## 📝 Notas

- La base de datos se crea automáticamente en MongoDB Atlas
- Los índices geoespaciales se crean automáticamente al iniciar
- El JWT expira en 7 días por defecto
- Las imágenes actualmente son URLs (se puede integrar Cloudinary después)

---

**Proyecto creado para gestión de incidentes de mascotas** 🐕🐈
