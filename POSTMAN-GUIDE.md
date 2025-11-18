# 🚀 Guía Rápida: Testear con Postman

## 📥 Paso 1: Importar la Colección

1. Abre **Postman**
2. Click en **Import** (arriba a la izquierda)
3. Arrastra el archivo **`postman-collection.json`** o selecciónalo
4. La colección "Pet Incident API - Complete Tests" aparecerá

## 🎯 Paso 2: Ejecutar los Tests en Orden

### ✅ 1. Health Check
- Carpeta raíz → **Health Check**
- Click **Send**
- Deberías ver: `"status": "success"`

### 👤 2. Registrar Usuario
- Carpeta **1. Auth** → **Register User**
- Click **Send**
- ✅ El token se guarda automáticamente

Si el usuario ya existe, pasa al siguiente paso.

### 🔐 3. Login
- Carpeta **1. Auth** → **Login User**
- Click **Send**
- ✅ El token se guarda automáticamente en las variables

### 📸 4. Upload de Imagen (¡IMPORTANTE!)
- Carpeta **2. Upload Images** → **Upload Single Image**
- Click en **Body** → verás "form-data"
- En la fila donde dice **"image"**:
  - Click en **"Select Files"** (a la derecha)
  - Selecciona una foto de tu PC (jpg, png, etc.)
- Click **Send**
- ✅ La URL de la imagen se guarda automáticamente en `{{imageUrl}}`

**Respuesta esperada:**
```json
{
  "status": "success",
  "data": {
    "url": "https://res.cloudinary.com/dbmyhjhzq/...",
    "publicId": "pet-incidents/abc123",
    "width": 1200,
    "height": 800
  }
}
```

### 🐕 5. Crear Incidente con la Imagen
- Carpeta **3. Incidents** → **Create Incident with Image**
- Click **Send**
- ✅ Usa automáticamente la imagen que subiste

### 📋 6. Ver Todos los Incidentes
- Carpeta **3. Incidents** → **Get All Incidents**
- Click **Send**
- Verás tu incidente con la imagen

---

## 🎨 Paso 3: Ver tu Imagen en Cloudinary

1. Ve a: https://console.cloudinary.com/
2. Login con tus credenciales:
   - Cloud name: **dbmyhjhzq**
   - (usa tu email/password)
3. Click en **Media Library**
4. Verás la carpeta **pet-incidents**
5. ¡Ahí está tu imagen! 🎉

---

## 🧪 Paso 4: Probar Otras Funcionalidades

### Upload Múltiple (hasta 3 imágenes)
- **2. Upload Images** → **Upload Multiple Images**
- Selecciona 2-3 archivos diferentes
- Click **Send**

### Buscar Incidentes Cercanos
- **3. Incidents** → **Get Incidents Nearby**
- Click **Send**
- Verás incidentes en un radio de 10km

### Ver Mis Estadísticas
- **4. Users** → **Get My Stats**
- Click **Send**
- Verás cuántos incidentes tienes (total, activos, resueltos)

### Actualizar Incidente
- **3. Incidents** → **Update Incident**
- Modifica el body si quieres
- Click **Send**

### Eliminar Imagen de Cloudinary
- **2. Upload Images** → **Delete Image**
- Click **Send**
- La imagen se borra de Cloudinary

---

## ⚡ Variables Automáticas

Postman guarda automáticamente estas variables después de cada request:

- `{{token}}` - Token JWT (después del login)
- `{{imageUrl}}` - URL de la última imagen subida
- `{{imagePublicId}}` - ID público de la imagen en Cloudinary
- `{{incidentId}}` - ID del último incidente creado
- `{{userId}}` - ID del usuario actual

**No necesitas copiar/pegar nada, todo se conecta automáticamente!** ✨

---

## 🎯 Flujo Completo Recomendado

```
1. Health Check ✅
   ↓
2. Register User (o Login si ya existe) ✅
   ↓
3. Upload Single Image 📸
   ↓
4. Create Incident with Image 🐕
   ↓
5. Get All Incidents 📋
   ↓
6. Get Incidents Nearby 🗺️
   ↓
7. Get My Stats 📊
```

---

## 🐛 Troubleshooting

### Error: "Not authorized, no token provided"
**Solución:** Ejecuta primero el **Login User** para obtener el token.

### Error: "No file uploaded"
**Solución:** En el upload, asegúrate de seleccionar un archivo en el campo "image".

### Error: "File size too large"
**Solución:** La imagen debe ser menor a 5MB. Usa una más pequeña.

### Error: "Invalid file type"
**Solución:** Solo se permiten JPG, PNG, WebP, GIF.

---

## 🎨 Transformar URLs de Cloudinary

Una vez que tengas una URL como:
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/v123/pet-incidents/abc.jpg
```

Puedes modificarla para obtener diferentes versiones:

**Thumbnail 200x200:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/w_200,h_200,c_fill/pet-incidents/abc.jpg
```

**Circular:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/w_150,h_150,c_fill,r_max/pet-incidents/abc.jpg
```

**Optimizada automáticamente:**
```
https://res.cloudinary.com/dbmyhjhzq/image/upload/q_auto,f_auto/pet-incidents/abc.jpg
```

---

## 📝 Notas Finales

- ✅ Todas las imágenes quedan almacenadas en Cloudinary (no expiran)
- ✅ El CDN de Cloudinary hace que las imágenes carguen rápido globalmente
- ✅ Las transformaciones son on-the-fly (no ocupan espacio extra)
- ✅ Plan gratuito: 25 GB storage + 25 GB bandwidth/mes

---

¡Listo para probar! 🚀
