# 🐾 Pet Incident API - Documentación de Endpoints

API REST para gestión de incidentes de mascotas (pérdidas y adopciones).

**Base URL:** `http://localhost:5000/api`

---

## 📋 Índice de Endpoints

### Autenticación
- [POST /auth/register](#post-authregister) - Registrar nuevo usuario
- [POST /auth/login](#post-authlogin) - Iniciar sesión
- [GET /auth/me](#get-authme) - Obtener usuario actual

### Usuarios
- [GET /users/profile](#get-usersprofile) - Obtener perfil
- [PUT /users/profile](#put-usersprofile) - Actualizar perfil
- [GET /users/stats](#get-usersstats) - Estadísticas del usuario

### Incidentes
- [POST /incidents](#post-incidents) - Crear incidente
- [GET /incidents](#get-incidents) - Listar todos los incidentes
- [GET /incidents/nearby](#get-incidentsnearby) - Incidentes cercanos
- [GET /incidents/:id](#get-incidentsid) - Obtener un incidente
- [GET /incidents/user/my-incidents](#get-incidentsusermyincidents) - Mis incidentes
- [PUT /incidents/:id](#put-incidentsid) - Actualizar incidente
- [DELETE /incidents/:id](#delete-incidentsid) - Eliminar incidente

---

## 🔐 Autenticación

### POST /auth/register
Registrar un nuevo usuario en el sistema.

**Request Body:**
```json
{
  "email": "juan@ejemplo.com",
  "password": "123456",
  "fullName": "Juan Pérez",
  "phone": "+51987654321",
  "photoURL": "https://ejemplo.com/foto.jpg" // Opcional
}
```

**Response (201 Created):**
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "6543abc123def456",
      "email": "juan@ejemplo.com",
      "fullName": "Juan Pérez",
      "phone": "+51987654321",
      "photoURL": "https://ejemplo.com/foto.jpg",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

### POST /auth/login
Iniciar sesión y obtener token JWT.

**Request Body:**
```json
{
  "email": "juan@ejemplo.com",
  "password": "123456"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "6543abc123def456",
      "email": "juan@ejemplo.com",
      "fullName": "Juan Pérez",
      "phone": "+51987654321",
      "photoURL": "https://ejemplo.com/foto.jpg",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

### GET /auth/me
Obtener información del usuario autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "6543abc123def456",
      "email": "juan@ejemplo.com",
      "fullName": "Juan Pérez",
      "phone": "+51987654321",
      "photoURL": "https://ejemplo.com/foto.jpg",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

## 👤 Usuarios

### GET /users/profile
Obtener perfil del usuario autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "6543abc123def456",
      "email": "juan@ejemplo.com",
      "fullName": "Juan Pérez",
      "phone": "+51987654321",
      "photoURL": "https://ejemplo.com/foto.jpg",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

### PUT /users/profile
Actualizar perfil del usuario.

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "fullName": "Juan Carlos Pérez",
  "phone": "+51999888777",
  "photoURL": "https://nueva-foto.com/imagen.jpg"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "6543abc123def456",
      "email": "juan@ejemplo.com",
      "fullName": "Juan Carlos Pérez",
      "phone": "+51999888777",
      "photoURL": "https://nueva-foto.com/imagen.jpg",
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T12:45:00.000Z"
    }
  }
}
```

---

### GET /users/stats
Obtener estadísticas de incidentes del usuario.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "stats": {
      "total": 15,
      "active": 8,
      "resolved": 6,
      "closed": 1
    }
  }
}
```

---

## 🐕 Incidentes

### POST /incidents
Crear un nuevo incidente (mascota perdida o en adopción).

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "incidentType": "lost",
  "petName": "Max",
  "petType": "dog",
  "breed": "Golden Retriever",
  "description": "Perro perdido el día 15 de noviembre cerca del parque. Tiene collar azul y responde al nombre de Max.",
  "imageUrls": [
    "https://ejemplo.com/imagen1.jpg",
    "https://ejemplo.com/imagen2.jpg"
  ],
  "latitude": -12.0464,
  "longitude": -77.0428,
  "locationName": "Parque Kennedy, Miraflores, Lima",
  "contactPhone": "+51987654321",
  "contactEmail": "juan@ejemplo.com"
}
```

**Campos:**
- `incidentType`: `"lost"` o `"adoption"`
- `petType`: `"dog"`, `"cat"` o `"other"`
- `imageUrls`: Array de URLs (máximo 3)
- `latitude`: Entre -90 y 90
- `longitude`: Entre -180 y 180

**Response (201 Created):**
```json
{
  "status": "success",
  "data": {
    "incident": {
      "_id": "6543xyz789abc012",
      "userId": "6543abc123def456",
      "incidentType": "lost",
      "petName": "Max",
      "petType": "dog",
      "breed": "Golden Retriever",
      "description": "Perro perdido el día 15 de noviembre...",
      "imageUrls": [
        "https://ejemplo.com/imagen1.jpg",
        "https://ejemplo.com/imagen2.jpg"
      ],
      "location": {
        "type": "Point",
        "coordinates": [-77.0428, -12.0464]
      },
      "locationName": "Parque Kennedy, Miraflores, Lima",
      "contactPhone": "+51987654321",
      "contactEmail": "juan@ejemplo.com",
      "status": "active",
      "user": {
        "_id": "6543abc123def456",
        "fullName": "Juan Pérez",
        "email": "juan@ejemplo.com",
        "photoURL": "https://ejemplo.com/foto.jpg"
      },
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

### GET /incidents
Obtener lista de incidentes con filtros y paginación.

**Query Parameters:**
- `type` (opcional): `"lost"` o `"adoption"`
- `status` (opcional): `"active"`, `"resolved"`, `"closed"` (default: `"active"`)
- `petType` (opcional): `"dog"`, `"cat"`, `"other"`
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Elementos por página (default: 20)
- `sortBy` (opcional): Campo para ordenar (default: `"createdAt"`)
- `order` (opcional): `"asc"` o `"desc"` (default: `"desc"`)

**Ejemplos:**
```
GET /api/incidents
GET /api/incidents?type=lost
GET /api/incidents?type=adoption&petType=dog
GET /api/incidents?status=active&page=2&limit=10
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "incidents": [
      {
        "_id": "6543xyz789abc012",
        "userId": "6543abc123def456",
        "incidentType": "lost",
        "petName": "Max",
        "petType": "dog",
        "breed": "Golden Retriever",
        "description": "Perro perdido...",
        "imageUrls": ["https://ejemplo.com/imagen1.jpg"],
        "location": {
          "type": "Point",
          "coordinates": [-77.0428, -12.0464]
        },
        "locationName": "Parque Kennedy, Miraflores",
        "contactPhone": "+51987654321",
        "contactEmail": "juan@ejemplo.com",
        "status": "active",
        "user": {
          "_id": "6543abc123def456",
          "fullName": "Juan Pérez",
          "phone": "+51987654321",
          "photoURL": "https://ejemplo.com/foto.jpg"
        },
        "createdAt": "2025-11-17T10:30:00.000Z",
        "updatedAt": "2025-11-17T10:30:00.000Z"
      }
    ],
    "pagination": {
      "total": 45,
      "page": 1,
      "pages": 3,
      "limit": 20
    }
  }
}
```

---

### GET /incidents/nearby
Obtener incidentes cercanos a una ubicación (búsqueda geográfica).

**Query Parameters:**
- `latitude` (requerido): Latitud de referencia
- `longitude` (requerido): Longitud de referencia
- `radius` (opcional): Radio de búsqueda en kilómetros (default: 10)
- `type` (opcional): `"lost"` o `"adoption"`
- `status` (opcional): Estado del incidente (default: `"active"`)

**Ejemplo:**
```
GET /api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=5
GET /api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10&type=lost
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "incidents": [
      {
        "_id": "6543xyz789abc012",
        "userId": "6543abc123def456",
        "incidentType": "lost",
        "petName": "Max",
        "petType": "dog",
        "breed": "Golden Retriever",
        "description": "Perro perdido...",
        "imageUrls": ["https://ejemplo.com/imagen1.jpg"],
        "location": {
          "type": "Point",
          "coordinates": [-77.0428, -12.0464]
        },
        "locationName": "Parque Kennedy, Miraflores",
        "contactPhone": "+51987654321",
        "contactEmail": "juan@ejemplo.com",
        "status": "active",
        "user": {
          "_id": "6543abc123def456",
          "fullName": "Juan Pérez",
          "phone": "+51987654321",
          "photoURL": "https://ejemplo.com/foto.jpg"
        },
        "distance": "2.45",
        "createdAt": "2025-11-17T10:30:00.000Z",
        "updatedAt": "2025-11-17T10:30:00.000Z"
      }
    ],
    "count": 8
  }
}
```

---

### GET /incidents/:id
Obtener detalles de un incidente específico.

**Ejemplo:**
```
GET /api/incidents/6543xyz789abc012
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "incident": {
      "_id": "6543xyz789abc012",
      "userId": "6543abc123def456",
      "incidentType": "lost",
      "petName": "Max",
      "petType": "dog",
      "breed": "Golden Retriever",
      "description": "Perro perdido el día 15 de noviembre...",
      "imageUrls": [
        "https://ejemplo.com/imagen1.jpg",
        "https://ejemplo.com/imagen2.jpg"
      ],
      "location": {
        "type": "Point",
        "coordinates": [-77.0428, -12.0464]
      },
      "locationName": "Parque Kennedy, Miraflores",
      "contactPhone": "+51987654321",
      "contactEmail": "juan@ejemplo.com",
      "status": "active",
      "user": {
        "_id": "6543abc123def456",
        "fullName": "Juan Pérez",
        "phone": "+51987654321",
        "email": "juan@ejemplo.com",
        "photoURL": "https://ejemplo.com/foto.jpg"
      },
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T10:30:00.000Z"
    }
  }
}
```

---

### GET /incidents/user/my-incidents
Obtener incidentes creados por el usuario autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
- `status` (opcional): `"active"`, `"resolved"`, `"closed"`
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Elementos por página (default: 20)

**Ejemplo:**
```
GET /api/incidents/user/my-incidents
GET /api/incidents/user/my-incidents?status=active
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "incidents": [
      {
        "_id": "6543xyz789abc012",
        "userId": "6543abc123def456",
        "incidentType": "lost",
        "petName": "Max",
        "petType": "dog",
        "breed": "Golden Retriever",
        "description": "Perro perdido...",
        "imageUrls": ["https://ejemplo.com/imagen1.jpg"],
        "location": {
          "type": "Point",
          "coordinates": [-77.0428, -12.0464]
        },
        "locationName": "Parque Kennedy, Miraflores",
        "contactPhone": "+51987654321",
        "contactEmail": "juan@ejemplo.com",
        "status": "active",
        "createdAt": "2025-11-17T10:30:00.000Z",
        "updatedAt": "2025-11-17T10:30:00.000Z"
      }
    ],
    "pagination": {
      "total": 5,
      "page": 1,
      "pages": 1,
      "limit": 20
    }
  }
}
```

---

### PUT /incidents/:id
Actualizar un incidente existente (solo el propietario).

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body (todos los campos son opcionales):**
```json
{
  "petName": "Maximus",
  "description": "Actualización: El perro fue visto en...",
  "status": "resolved",
  "latitude": -12.0500,
  "longitude": -77.0450,
  "locationName": "Nueva ubicación"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "incident": {
      "_id": "6543xyz789abc012",
      "userId": "6543abc123def456",
      "incidentType": "lost",
      "petName": "Maximus",
      "petType": "dog",
      "breed": "Golden Retriever",
      "description": "Actualización: El perro fue visto en...",
      "imageUrls": ["https://ejemplo.com/imagen1.jpg"],
      "location": {
        "type": "Point",
        "coordinates": [-77.0450, -12.0500]
      },
      "locationName": "Nueva ubicación",
      "contactPhone": "+51987654321",
      "contactEmail": "juan@ejemplo.com",
      "status": "resolved",
      "user": {
        "_id": "6543abc123def456",
        "fullName": "Juan Pérez",
        "phone": "+51987654321",
        "photoURL": "https://ejemplo.com/foto.jpg"
      },
      "createdAt": "2025-11-17T10:30:00.000Z",
      "updatedAt": "2025-11-17T15:20:00.000Z"
    }
  }
}
```

---

### DELETE /incidents/:id
Eliminar un incidente (solo el propietario).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Incident deleted successfully"
}
```

---

## ⚠️ Códigos de Error

### 400 Bad Request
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

### 401 Unauthorized
```json
{
  "status": "error",
  "message": "Not authorized, no token provided"
}
```

### 403 Forbidden
```json
{
  "status": "error",
  "message": "Not authorized to update this incident"
}
```

### 404 Not Found
```json
{
  "status": "error",
  "message": "Incident not found"
}
```

### 500 Internal Server Error
```json
{
  "status": "error",
  "message": "Error creating incident"
}
```

---

## 🧪 Testing con cURL

### Registrar usuario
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

### Crear incidente
```bash
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {TU_TOKEN_AQUI}" \
  -d '{
    "incidentType": "lost",
    "petName": "Max",
    "petType": "dog",
    "breed": "Golden Retriever",
    "description": "Perro perdido cerca del parque Kennedy",
    "imageUrls": ["https://ejemplo.com/imagen1.jpg"],
    "latitude": -12.0464,
    "longitude": -77.0428,
    "locationName": "Parque Kennedy, Miraflores",
    "contactPhone": "+51987654321",
    "contactEmail": "test@ejemplo.com"
  }'
```

### Listar incidentes
```bash
curl http://localhost:5000/api/incidents
```

### Incidentes cercanos
```bash
curl "http://localhost:5000/api/incidents/nearby?latitude=-12.0464&longitude=-77.0428&radius=10"
```
