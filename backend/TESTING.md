# 🧪 Colección de Pruebas - Pet Incident API

Colección de requests para probar todos los endpoints de la API.

## 📌 Variables de Entorno

Configura estas variables antes de empezar:

```
BASE_URL=http://localhost:5000/api
TOKEN=<se_obtiene_del_login>
INCIDENT_ID=<se_obtiene_al_crear_incidente>
```

---

## 1️⃣ HEALTH CHECK

### ✅ Health Check
```bash
curl http://localhost:5000/api/health
```

---

## 2️⃣ AUTENTICACIÓN

### 📝 Registrar Usuario 1
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "maria@ejemplo.com",
    "password": "123456",
    "fullName": "María García",
    "phone": "+51987654321",
    "photoURL": "https://i.pravatar.cc/150?img=1"
  }'
```

### 📝 Registrar Usuario 2
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "carlos@ejemplo.com",
    "password": "123456",
    "fullName": "Carlos López",
    "phone": "+51999888777",
    "photoURL": "https://i.pravatar.cc/150?img=2"
  }'
```

### 🔐 Login Usuario 1
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "maria@ejemplo.com",
    "password": "123456"
  }'
```

**⚠️ IMPORTANTE: Guarda el token que recibes en la respuesta**

### 👤 Obtener Usuario Actual
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 3️⃣ INCIDENTES - CREAR

### 🐕 Crear Incidente: Perro Perdido
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "lost",
    "petName": "Max",
    "petType": "dog",
    "breed": "Golden Retriever",
    "description": "Perro perdido el día 15 de noviembre cerca del parque Kennedy. Tiene collar azul con placa. Muy amigable, responde al nombre de Max.",
    "imageUrls": [
      "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400"
    ],
    "latitude": -12.0464,
    "longitude": -77.0428,
    "locationName": "Parque Kennedy, Miraflores, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "maria@ejemplo.com"
  }'
```

### 🐕 Crear Incidente: Perro en Adopción
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "adoption",
    "petName": "Luna",
    "petType": "dog",
    "breed": "Mestizo",
    "description": "Perrita de 2 años en busca de hogar. Es muy cariñosa, está vacunada y esterilizada. Ideal para familias con niños.",
    "imageUrls": [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400"
    ],
    "latitude": -12.0522,
    "longitude": -77.0420,
    "locationName": "San Isidro, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "maria@ejemplo.com"
  }'
```

### 🐈 Crear Incidente: Gato Perdido
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "lost",
    "petName": "Michi",
    "petType": "cat",
    "breed": "Siamés",
    "description": "Gato siamés perdido cerca del centro comercial. Ojos azules, muy característico. Se escapó el 10 de noviembre.",
    "imageUrls": [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400"
    ],
    "latitude": -12.0450,
    "longitude": -77.0380,
    "locationName": "Larcomar, Miraflores, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "maria@ejemplo.com"
  }'
```

### 🐈 Crear Incidente: Gato en Adopción
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "adoption",
    "petName": "Pelusa",
    "petType": "cat",
    "breed": "Angora",
    "description": "Gatita de 1 año, muy tranquila y limpia. Busca un hogar amoroso. Ya está vacunada y desparasitada.",
    "imageUrls": [
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400"
    ],
    "latitude": -12.0600,
    "longitude": -77.0300,
    "locationName": "Barranco, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "maria@ejemplo.com"
  }'
```

### 🐕 Crear Incidente: Perro Perdido en Surco
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "incidentType": "lost",
    "petName": "Rocky",
    "petType": "dog",
    "breed": "Labrador",
    "description": "Perro labrador color negro perdido en el parque. Tiene chip de identificación. Se perdió el 12 de noviembre.",
    "imageUrls": [
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400"
    ],
    "latitude": -12.1400,
    "longitude": -76.9900,
    "locationName": "Parque de la Amistad, Surco, Lima",
    "contactPhone": "+51987654321",
    "contactEmail": "maria@ejemplo.com"
  }'
```

---

## 4️⃣ INCIDENTES - CONSULTAS PÚBLICAS

### 📋 Listar Todos los Incidentes
```bash
curl http://localhost:5000/api/incidents
```

### 📋 Listar Solo Mascotas Perdidas
```bash
curl "http://localhost:5000/api/incidents?type=lost"
```

### 📋 Listar Solo Mascotas en Adopción
```bash
curl "http://localhost:5000/api/incidents?type=adoption"
```

### 📋 Listar Solo Perros
```bash
curl "http://localhost:5000/api/incidents?petType=dog"
```

### 📋 Listar Perros Perdidos
```bash
curl "http://localhost:5000/api/incidents?type=lost&petType=dog"
```

### 📋 Paginación: Página 1, 5 elementos
```bash
curl "http://localhost:5000/api/incidents?page=1&limit=5"
```

### 📋 Incidentes Resueltos
```bash
curl "http://localhost:5000/api/incidents?status=resolved"
```

---

## 5️⃣ BÚSQUEDA GEOGRÁFICA

### 🗺️ Incidentes Cercanos a Miraflores (10km)
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10"
```

### 🗺️ Incidentes Cercanos a Miraflores (5km)
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=5"
```

### 🗺️ Perros Perdidos Cercanos (10km)
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10&type=lost"
```

### 🗺️ Mascotas en Adopción Cercanas (10km)
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10&type=adoption"
```

---

## 6️⃣ INCIDENTES - DETALLE

### 🔍 Obtener Incidente por ID
```bash
curl http://localhost:5000/api/incidents/INCIDENT_ID_AQUI
```

---

## 7️⃣ INCIDENTES - MIS INCIDENTES (Requiere Auth)

### 📱 Mis Incidentes
```bash
curl http://localhost:5000/api/incidents/user/my-incidents \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### 📱 Mis Incidentes Activos
```bash
curl "http://localhost:5000/api/incidents/user/my-incidents?status=active" \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 8️⃣ INCIDENTES - ACTUALIZAR (Requiere Auth)

### ✏️ Actualizar Descripción
```bash
curl -X PUT http://localhost:5000/api/incidents/INCIDENT_ID_AQUI \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "description": "ACTUALIZACIÓN: El perro fue visto cerca del mercado. Por favor contactar urgente."
  }'
```

### ✏️ Marcar como Resuelto
```bash
curl -X PUT http://localhost:5000/api/incidents/INCIDENT_ID_AQUI \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "status": "resolved",
    "description": "¡Encontrado! Gracias a todos por la ayuda."
  }'
```

### ✏️ Actualizar Ubicación
```bash
curl -X PUT http://localhost:5000/api/incidents/INCIDENT_ID_AQUI \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "latitude": -12.0500,
    "longitude": -77.0450,
    "locationName": "Nueva ubicación avistada"
  }'
```

---

## 9️⃣ PERFIL DE USUARIO (Requiere Auth)

### 👤 Obtener Mi Perfil
```bash
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### ✏️ Actualizar Mi Perfil
```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -d '{
    "fullName": "María García Rodríguez",
    "phone": "+51999111222",
    "photoURL": "https://i.pravatar.cc/150?img=5"
  }'
```

### 📊 Mis Estadísticas
```bash
curl http://localhost:5000/api/users/stats \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 🔟 INCIDENTES - ELIMINAR (Requiere Auth)

### 🗑️ Eliminar Incidente
```bash
curl -X DELETE http://localhost:5000/api/incidents/INCIDENT_ID_AQUI \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

## 📊 RESPUESTAS ESPERADAS

### ✅ Respuesta Exitosa (201 Created - Registro)
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "673a1b2c3d4e5f6g7h8i9j0k",
      "email": "maria@ejemplo.com",
      "fullName": "María García",
      "phone": "+51987654321",
      "photoURL": "https://i.pravatar.cc/150?img=1",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

### ❌ Error de Validación (400)
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### ❌ Error de Autenticación (401)
```json
{
  "status": "error",
  "message": "Not authorized, no token provided"
}
```

---

## 🎯 FLUJO DE PRUEBA RECOMENDADO

1. **Health Check** → Verificar que el servidor esté corriendo
2. **Registrar Usuario** → Crear cuenta nueva
3. **Login** → Obtener token JWT (¡guardarlo!)
4. **Crear 3-5 Incidentes** → Con diferentes tipos y ubicaciones
5. **Listar Todos los Incidentes** → Ver la lista completa
6. **Buscar Cercanos** → Probar búsqueda geográfica
7. **Obtener Mis Incidentes** → Ver solo los propios
8. **Actualizar Incidente** → Cambiar estado o descripción
9. **Ver Estadísticas** → Revisar contadores
10. **Eliminar Incidente** → Limpiar datos de prueba

---

## 💡 TIPS PARA TESTING

1. **Usa Postman o Insomnia** para pruebas más cómodas
2. **Guarda el token en una variable** para no copiarlo cada vez
3. **Guarda los IDs de incidentes** para probar actualizaciones
4. **Crea múltiples usuarios** para probar permisos
5. **Prueba coordenadas reales** de Lima, Perú para búsquedas geográficas

### Coordenadas de referencia en Lima:
- **Miraflores:** `-12.0464, -77.0428`
- **San Isidro:** `-12.0522, -77.0420`
- **Barranco:** `-12.0600, -77.0300`
- **Surco:** `-12.1400, -76.9900`
- **San Borja:** `-12.0920, -76.9969`

---

¡Listo para probar! 🚀
