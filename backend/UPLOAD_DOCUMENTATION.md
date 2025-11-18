# 📸 Upload de Imágenes con Cloudinary

Sistema de carga de imágenes integrado con Cloudinary para el backend del Pet Incident Management System.

---

## 🎯 Características

✅ Upload de imágenes a Cloudinary  
✅ Optimización automática (calidad y formato)  
✅ Redimensionamiento automático (máx 1200x1200)  
✅ Validación de tipos de archivo (JPEG, PNG, WebP, GIF)  
✅ Límite de tamaño: 5MB por imagen  
✅ Máximo 3 imágenes por vez  
✅ Eliminación de imágenes  
✅ CDN global incluido  

---

## 📡 Endpoints Disponibles

### 1. Upload Single Image

**POST** `/api/upload/single`

Sube una sola imagen a Cloudinary.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body (form-data):**
```
image: [archivo]
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "url": "https://res.cloudinary.com/dbmyhjhzq/image/upload/v1234567890/pet-incidents/abc123.jpg",
    "publicId": "pet-incidents/abc123",
    "width": 1200,
    "height": 800,
    "format": "jpg",
    "size": 245678
  }
}
```

---

### 2. Upload Multiple Images

**POST** `/api/upload/multiple`

Sube múltiples imágenes (máximo 3).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Body (form-data):**
```
images: [archivo1]
images: [archivo2]
images: [archivo3]
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "images": [
      {
        "url": "https://res.cloudinary.com/dbmyhjhzq/image/upload/.../img1.jpg",
        "publicId": "pet-incidents/img1",
        "width": 1200,
        "height": 800,
        "format": "jpg",
        "size": 245678
      },
      {
        "url": "https://res.cloudinary.com/dbmyhjhzq/image/upload/.../img2.jpg",
        "publicId": "pet-incidents/img2",
        "width": 1000,
        "height": 750,
        "format": "jpg",
        "size": 198456
      }
    ],
    "count": 2
  }
}
```

---

### 3. Delete Image

**DELETE** `/api/upload`

Elimina una imagen de Cloudinary.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body (opción 1 - URL):**
```json
{
  "url": "https://res.cloudinary.com/dbmyhjhzq/image/upload/v1234/pet-incidents/abc123.jpg"
}
```

**Body (opción 2 - Public ID):**
```json
{
  "publicId": "pet-incidents/abc123"
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "message": "Image deleted successfully"
}
```

---

## 🧪 Probar con cURL

### Upload Single Image

```bash
curl -X POST http://localhost:5000/api/upload/single \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -F "image=@/ruta/a/tu/imagen.jpg"
```

### Upload Multiple Images

```bash
curl -X POST http://localhost:5000/api/upload/multiple \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -F "images=@/ruta/a/imagen1.jpg" \
  -F "images=@/ruta/a/imagen2.jpg" \
  -F "images=@/ruta/a/imagen3.jpg"
```

### Delete Image

```bash
curl -X DELETE http://localhost:5000/api/upload \
  -H "Authorization: Bearer TU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://res.cloudinary.com/dbmyhjhzq/image/upload/v1234/pet-incidents/abc123.jpg"
  }'
```

---

## 🧪 Probar con Postman

### 1. Upload Single Image

1. **Method:** POST
2. **URL:** `http://localhost:5000/api/upload/single`
3. **Headers:**
   - `Authorization: Bearer {tu_token}`
4. **Body:** 
   - Selecciona **form-data**
   - Key: `image` (tipo: File)
   - Value: Selecciona tu archivo de imagen
5. **Send**

### 2. Upload Multiple Images

1. **Method:** POST
2. **URL:** `http://localhost:5000/api/upload/multiple`
3. **Headers:**
   - `Authorization: Bearer {tu_token}`
4. **Body:**
   - Selecciona **form-data**
   - Key: `images` (tipo: File)
   - Selecciona múltiples archivos (hasta 3)
5. **Send**

---

## 🎨 Transformaciones de Cloudinary

Las imágenes se suben con estas optimizaciones automáticas:

```javascript
{
  width: 1200,
  height: 1200,
  crop: 'limit',      // No deforma, solo limita tamaño
  quality: 'auto',    // Calidad automática según el dispositivo
  fetch_format: 'auto' // WebP para navegadores compatibles
}
```

### Transformaciones on-the-fly

Puedes modificar la URL para obtener diferentes versiones:

**URL original:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/v123/pet-incidents/dog.jpg
```

**Thumbnail 200x200:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/w_200,h_200,c_fill/pet-incidents/dog.jpg
```

**Thumbnail circular:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/w_200,h_200,c_fill,r_max/pet-incidents/dog.jpg
```

**Optimizada automática:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/q_auto,f_auto/pet-incidents/dog.jpg
```

---

## 🔧 Uso en Creación de Incidentes

### Flujo Completo

1. **Upload las imágenes primero:**
```bash
POST /api/upload/multiple
```

2. **Guarda las URLs que recibes**

3. **Crea el incidente con las URLs:**
```bash
POST /api/incidents
{
  "incidentType": "lost",
  "petName": "Max",
  ...
  "imageUrls": [
    "https://res.cloudinary.com/dbmyhjhzq/image/upload/.../img1.jpg",
    "https://res.cloudinary.com/dbmyhjhzq/image/upload/.../img2.jpg"
  ]
}
```

---

## ⚠️ Validaciones

### Tipos de archivo permitidos:
- ✅ JPEG / JPG
- ✅ PNG
- ✅ WebP
- ✅ GIF
- ❌ Otros formatos (rechazados)

### Límites:
- Tamaño máximo por imagen: **5 MB**
- Máximo de imágenes por request: **3**
- Dimensiones máximas (auto-resize): **1200x1200 px**

---

## ❌ Manejo de Errores

### Error: No token

```json
{
  "status": "error",
  "message": "Not authorized, no token provided"
}
```

**Solución:** Incluye el header `Authorization: Bearer {token}`

---

### Error: Archivo muy grande

```json
{
  "status": "error",
  "message": "File size too large. Maximum size is 5MB."
}
```

**Solución:** Reduce el tamaño de la imagen antes de subir

---

### Error: Tipo de archivo inválido

```json
{
  "status": "error",
  "message": "Invalid file type. Only JPEG, PNG, WebP and GIF are allowed."
}
```

**Solución:** Convierte la imagen a un formato permitido

---

### Error: Demasiadas imágenes

```json
{
  "status": "error",
  "message": "Maximum 3 images allowed"
}
```

**Solución:** Sube máximo 3 imágenes por request

---

## 📊 Plan Gratuito de Cloudinary

Tu cuenta tiene:

- ✅ **25 GB** de almacenamiento
- ✅ **25 GB** de bandwidth por mes
- ✅ **Transformaciones ilimitadas**
- ✅ **CDN global**

**Estimación:** ~8,000 imágenes de 3MB cada una

---

## 🔐 Seguridad

- ✅ Todos los endpoints requieren autenticación JWT
- ✅ Validación de tipos de archivo en el servidor
- ✅ Límites de tamaño aplicados
- ✅ Cloudinary credentials en variables de entorno
- ✅ Las imágenes se almacenan en carpeta `pet-incidents`

---

## 🎯 Próximos Pasos

Una vez que pruebes el upload:

1. ✅ Integra el upload en tu app frontend
2. ✅ Agrega preview antes de subir
3. ✅ Implementa crop/resize en el frontend
4. ✅ Agrega loading states durante upload

---

## 📝 Notas Importantes

- Las URLs de Cloudinary son permanentes (no expiran)
- Las imágenes se optimizan automáticamente
- El CDN global hace que las imágenes carguen rápido en todo el mundo
- Puedes ver todas tus imágenes en el dashboard de Cloudinary

---

¡Todo listo para empezar a subir imágenes! 🚀
