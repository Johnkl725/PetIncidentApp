# 🐾 Pet Incident Management System

Sistema completo de gestión de incidentes de mascotas (pérdidas y adopciones) con backend Node.js y frontend React Native.

## 📦 Estructura del Proyecto

```
pet-incident-app/
├── backend/                 # API REST con Node.js + Express + MongoDB
│   ├── src/
│   ├── package.json
│   ├── Dockerfile          # Producción
│   ├── Dockerfile.dev      # Desarrollo
│   └── README.md
├── docker-compose.yml      # Orquestación de servicios
└── README.md              # Este archivo
```

## 🚀 Inicio Rápido con Docker (RECOMENDADO)

### Prerrequisitos
- Docker Desktop instalado
- Docker Compose instalado

### 1. Levantar todos los servicios

```bash
docker-compose up --build
```

Esto hará:
- ✅ Construir la imagen del backend
- ✅ Instalar todas las dependencias dentro del contenedor
- ✅ Conectar a MongoDB Atlas
- ✅ Habilitar hot-reload (los cambios en el código se reflejan automáticamente)
- ✅ Exponer el API en `http://localhost:5000`

### 2. Verificar que está funcionando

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

### 3. Ver logs en tiempo real

```bash
docker-compose logs -f backend
```

### 4. Detener los servicios

```bash
docker-compose down
```

### 5. Reconstruir tras cambios en package.json

```bash
docker-compose down
docker-compose up --build
```

## 🛠️ Desarrollo Local (Sin Docker)

Si prefieres trabajar sin Docker:

```bash
cd backend
npm install
npm run dev
```

## 📚 Documentación

- **Backend API:** Ver [backend/README.md](backend/README.md)
- **Endpoints:** Ver [backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)
- **Upload Imágenes:** Ver [backend/UPLOAD_DOCUMENTATION.md](backend/UPLOAD_DOCUMENTATION.md)
- **Testing:** Ver [backend/TESTING.md](backend/TESTING.md)

## 🧪 Probar la API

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

### Login y obtener token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@ejemplo.com",
    "password": "123456"
  }'
```

**Guarda el token para las siguientes peticiones**

### Crear incidente de mascota perdida
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "lost",
    "petName": "Max",
    "petType": "dog",
    "breed": "Golden Retriever",
    "description": "Perro perdido cerca del parque",
    "imageUrls": ["https://ejemplo.com/max.jpg"],
    "latitude": -12.0464,
    "longitude": -77.0428,
    "locationName": "Parque Kennedy, Miraflores",
    "contactPhone": "+51987654321",
    "contactEmail": "test@ejemplo.com"
  }'
```

### Listar todos los incidentes
```bash
curl http://localhost:5000/api/incidents
```

### Buscar incidentes cercanos (10km)
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10"
```

## 📋 Comandos Docker Útiles

### Ver servicios corriendo
```bash
docker-compose ps
```

### Ejecutar comandos dentro del contenedor
```bash
docker-compose exec backend npm install nueva-dependencia
docker-compose exec backend sh  # Acceder a la shell
```

### Limpiar todo (contenedores, volúmenes, imágenes)
```bash
docker-compose down -v --rmi all
```

### Ver logs de un servicio específico
```bash
docker-compose logs backend
docker-compose logs -f backend  # Seguir logs en tiempo real
```

## 🔧 Variables de Entorno

El archivo `.env` en `backend/` ya está configurado con:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://user21:fortunato12@cluster0.jlud7tm.mongodb.net/pet-incident-app?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=mi-super-secreto-jwt-key-2025-pet-incidents
JWT_EXPIRE=7d
CORS_ORIGIN=*
```

## 🌟 Características

✅ **Backend completo:**
- Autenticación JWT (registro, login, verificación)
- CRUD de incidentes (mascotas perdidas y en adopción)
- Búsqueda geográfica con MongoDB 2dsphere
- Paginación, filtros y ordenamiento
- **Upload de imágenes con Cloudinary** (optimización automática, CDN)
- Validación de datos
- Rate limiting y seguridad

✅ **MongoDB Atlas:**
- Base de datos en la nube
- Índices geoespaciales
- Alta disponibilidad

✅ **Docker:**
- Desarrollo con hot-reload
- Aislamiento de dependencias
- Fácil despliegue

## 📊 Endpoints Principales

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/health` | Health check | No |
| POST | `/api/auth/register` | Registrar usuario | No |
| POST | `/api/auth/login` | Login | No |
| GET | `/api/auth/me` | Usuario actual | Sí |
| POST | `/api/incidents` | Crear incidente | Sí |
| GET | `/api/incidents` | Listar incidentes | No |
| GET | `/api/incidents/nearby` | Incidentes cercanos | No |
| GET | `/api/incidents/:id` | Detalle | No |
| PUT | `/api/incidents/:id` | Actualizar | Sí (owner) |
| DELETE | `/api/incidents/:id` | Eliminar | Sí (owner) |

Ver documentación completa en [backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)

## 🐛 Troubleshooting

### Puerto 5000 ocupado
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Cambiar puerto en docker-compose.yml
ports:
  - "5001:5000"
```

### Problemas de conexión a MongoDB Atlas
- Verifica que tu IP esté en la whitelist de MongoDB Atlas
- Asegúrate de tener conexión a internet
- Verifica las credenciales en `.env`

### Hot reload no funciona
```bash
# Reconstruir el contenedor
docker-compose down
docker-compose up --build
```

## 🎯 Próximos Pasos

1. ✅ Backend funcionando con Docker
2. ✅ Upload de imágenes con Cloudinary
3. ⏳ Frontend React Native
4. ⏳ Integración de mapas
5. ⏳ Deploy en producción

## 📞 Soporte

Para más información, consulta la documentación en:
- [Backend README](backend/README.md)
- [API Documentation](backend/API_DOCUMENTATION.md)
- [Testing Guide](backend/TESTING.md)

---

**Proyecto creado para gestión de incidentes de mascotas** 🐕🐈
