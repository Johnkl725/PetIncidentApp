# 🐾 APIs de Animales Perdidos y en Adopción

## 📋 Resumen

Nuevas APIs especializadas para gestionar animales perdidos y en adopción con filtros avanzados y búsqueda geoespacial.

---

## 🔴 Animales Perdidos (Lost Pets)

### 1. **Listar Todos los Animales Perdidos**

```http
GET /api/incidents/lost-pets
```

**Descripción:** Obtiene todos los animales perdidos activos con paginación.

**Query Parameters:**
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Items por página (default: 20)
- `petName` (opcional): Filtrar por nombre (búsqueda parcial, case-insensitive)
- `petType` (opcional): Filtrar por tipo (dog, cat, other)
- `breed` (opcional): Filtrar por raza (búsqueda parcial)
- `sortBy` (opcional): Campo para ordenar (default: createdAt)
- `order` (opcional): Orden (asc, desc) (default: desc)

**Ejemplo:**
```http
GET /api/incidents/lost-pets?page=1&limit=20
GET /api/incidents/lost-pets?petName=Rocky&petType=dog
```

**Respuesta:**
```json
{
  "status": "success",
  "data": {
    "lostPets": [
      {
        "_id": "...",
        "incidentType": "lost",
        "petName": "Rocky",
        "petType": "dog",
        "breed": "Chihuahua",
        "description": "Mi compañero ha desaparecido...",
        "imageUrls": ["https://..."],
        "location": {
          "type": "Point",
          "coordinates": [-77.0428, -12.0464]
        },
        "locationName": "Parque Kennedy, Miraflores",
        "contactPhone": "+51987654321",
        "contactEmail": "test@ejemplo.com",
        "status": "active",
        "user": {
          "_id": "...",
          "fullName": "Usuario Test",
          "phone": "+51987654321",
          "photoURL": "https://..."
        },
        "createdAt": "2025-11-17T...",
        "updatedAt": "2025-11-17T..."
      }
    ],
    "pagination": {
      "total": 6,
      "page": 1,
      "pages": 1,
      "limit": 20
    }
  }
}
```

---

### 2. **Buscar Animales Perdidos por Nombre**

```http
GET /api/incidents/lost-pets?petName=Rocky
```

**Descripción:** Filtra animales perdidos cuyo nombre contenga el texto buscado (case-insensitive).

**Ejemplo:**
```http
GET /api/incidents/lost-pets?petName=max
// Encuentra: "Max", "Maximiliano", "maxwell"
```

---

### 3. **Animales Perdidos Cerca de Mí**

```http
GET /api/incidents/lost-pets/nearby
```

**Descripción:** Busca animales perdidos cerca de una ubicación específica usando búsqueda geoespacial.

**Query Parameters (requeridos):**
- `latitude`: Latitud de tu ubicación actual
- `longitude`: Longitud de tu ubicación actual
- `radius` (opcional): Radio de búsqueda en kilómetros (default: 10)

**Query Parameters (opcionales):**
- `petName`: Filtrar por nombre
- `petType`: Filtrar por tipo

**Ejemplo:**
```http
GET /api/incidents/lost-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=5
GET /api/incidents/lost-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=10&petName=Luna
```

**Respuesta:**
```json
{
  "status": "success",
  "data": {
    "lostPets": [
      {
        "_id": "...",
        "petName": "Rocky",
        "petType": "dog",
        "breed": "Chihuahua",
        "description": "...",
        "imageUrls": ["..."],
        "locationName": "Parque Kennedy, Miraflores",
        "contactPhone": "+51987654321",
        "user": {
          "fullName": "Usuario Test",
          "phone": "+51987654321"
        },
        "distance": 2.35,  // ← Distancia en km
        "createdAt": "2025-11-17T..."
      },
      {
        "petName": "Max",
        "distance": 4.82,
        // ...
      }
    ],
    "count": 4,
    "searchRadius": 10
  }
}
```

**Características:**
- ✅ Ordena automáticamente por distancia (más cerca primero)
- ✅ Incluye distancia exacta en kilómetros
- ✅ Máximo 50 resultados
- ✅ Usa índices geoespaciales de MongoDB para búsqueda eficiente

---

## 🟢 Animales en Adopción (Adoption Pets)

### 4. **Listar Todos los Animales en Adopción**

```http
GET /api/incidents/adoption-pets
```

**Descripción:** Obtiene todos los animales disponibles para adopción.

**Query Parameters:**
- `page` (opcional): Número de página
- `limit` (opcional): Items por página
- `petName` (opcional): Filtrar por nombre
- `petType` (opcional): Filtrar por tipo
- `breed` (opcional): Filtrar por raza
- `sortBy` (opcional): Campo para ordenar
- `order` (opcional): Orden (asc, desc)

**Ejemplo:**
```http
GET /api/incidents/adoption-pets?page=1&limit=20
GET /api/incidents/adoption-pets?petType=cat
```

**Respuesta:** Similar a lost-pets, pero con `incidentType: "adoption"`

---

### 5. **Buscar Animales en Adopción por Nombre**

```http
GET /api/incidents/adoption-pets?petName=Toby
```

**Ejemplo:**
```http
GET /api/incidents/adoption-pets?petName=bob
// Encuentra: "Bobby", "Bob", "Roberto"
```

---

### 6. **Animales en Adopción Cerca de Mí**

```http
GET /api/incidents/adoption-pets/nearby
```

**Descripción:** Busca animales disponibles para adopción cerca de tu ubicación.

**Query Parameters:** Mismos que lost-pets/nearby

**Ejemplo:**
```http
GET /api/incidents/adoption-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=15
GET /api/incidents/adoption-pets/nearby?latitude=-12.0464&longitude=-77.0428&radius=10&petType=dog
```

**Respuesta:**
```json
{
  "status": "success",
  "data": {
    "adoptionPets": [
      {
        "_id": "...",
        "petName": "Toby",
        "petType": "dog",
        "breed": "Mestizo",
        "description": "Perrito adorable busca hogar...",
        "imageUrls": ["..."],
        "locationName": "Larcomar, Miraflores",
        "contactPhone": "+51987654321",
        "user": {
          "fullName": "Usuario Test"
        },
        "distance": 1.25,  // ← Distancia en km
        "createdAt": "2025-11-17T..."
      }
    ],
    "count": 3,
    "searchRadius": 15
  }
}
```

---

## 🎯 Casos de Uso para el Frontend

### **Caso 1: Pantalla "Animales Perdidos"**

```javascript
// Mostrar todos los animales perdidos
const response = await fetch('http://localhost:5000/api/incidents/lost-pets');
const { data } = await response.json();

// Renderizar data.lostPets en cards como tu diseño
data.lostPets.forEach(pet => {
  // Mostrar: pet.petName, pet.imageUrls[0], pet.description
  // Botón contacto: pet.contactPhone
});
```

---

### **Caso 2: Buscar por Nombre (Barra de búsqueda)**

```javascript
const searchName = "Rocky"; // Del input del usuario
const response = await fetch(
  `http://localhost:5000/api/incidents/lost-pets?petName=${searchName}`
);
const { data } = await response.json();

// Mostrar resultados filtrados
```

---

### **Caso 3: Botón "Cerca de Mí" (Geolocalización)**

```javascript
// 1. Obtener ubicación del usuario
navigator.geolocation.getCurrentPosition(async (position) => {
  const { latitude, longitude } = position.coords;
  
  // 2. Buscar animales cerca
  const response = await fetch(
    `http://localhost:5000/api/incidents/lost-pets/nearby?` +
    `latitude=${latitude}&longitude=${longitude}&radius=10`
  );
  const { data } = await response.json();
  
  // 3. Mostrar con distancia
  data.lostPets.forEach(pet => {
    console.log(`${pet.petName} - ${pet.distance} km de ti`);
  });
});
```

---

### **Caso 4: Filtros Combinados**

```javascript
// Buscar perros perdidos llamados "Max" cerca de mí
const response = await fetch(
  `http://localhost:5000/api/incidents/lost-pets/nearby?` +
  `latitude=-12.0464&longitude=-77.0428&` +
  `radius=10&petName=Max&petType=dog`
);
```

---

## 🧪 Generar Datos de Prueba

Para probar las APIs, ejecuta el script generador:

```bash
cd backend
node test-data-generator.js
```

Esto creará:
- ✅ 6 animales perdidos en diferentes ubicaciones de Lima
- ✅ 6 animales en adopción en diferentes ubicaciones
- ✅ Usuario de prueba: `testuser@ejemplo.com` / `123456`

---

## 🗺️ Ubicaciones de Prueba en Lima

| Lugar | Latitud | Longitud |
|-------|---------|----------|
| Parque Kennedy, Miraflores | -12.0464 | -77.0428 |
| Plaza San Martín, Lima Centro | -12.0464 | -77.0297 |
| Larcomar, Miraflores | -12.1338 | -77.0296 |
| Parque de la Reserva | -12.0707 | -77.0381 |
| Costa Verde, Barranco | -12.1479 | -77.0203 |

Usa estas coordenadas para probar las búsquedas "nearby".

---

## 📱 Integración con React Native

```javascript
// hooks/useLostPets.js
import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

export const useLostPetsNearby = (radius = 10) => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNearbyPets = async () => {
      // Pedir permisos de ubicación
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      // Obtener ubicación
      const location = await Location.getCurrentPositionAsync({});
      
      // Buscar mascotas
      const response = await fetch(
        `${API_URL}/incidents/lost-pets/nearby?` +
        `latitude=${location.coords.latitude}&` +
        `longitude=${location.coords.longitude}&` +
        `radius=${radius}`
      );
      
      const { data } = await response.json();
      setPets(data.lostPets);
      setLoading(false);
    };

    fetchNearbyPets();
  }, [radius]);

  return { pets, loading };
};
```

---

## ⚡ Optimizaciones

Las APIs incluyen:
- ✅ **Índices geoespaciales** MongoDB 2dsphere para búsquedas rápidas
- ✅ **Paginación** para evitar cargar muchos datos
- ✅ **Populate** de datos del usuario en una sola query
- ✅ **Búsqueda case-insensitive** con regex optimizado
- ✅ **Caché** de resultados (implementar en frontend)

---

¿Necesitas más detalles o quieres agregar algún filtro adicional? 🚀
