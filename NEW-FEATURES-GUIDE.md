# 🎉 Nuevas Funcionalidades - Pet Incident API

## ✅ Implementado

### 📧 1. Sistema de Recuperación de Contraseña

**Endpoints:**
- `POST /api/auth/forgot-password` - Solicitar reset de contraseña
- `POST /api/auth/reset-password/:token` - Cambiar contraseña con token

**Flujo:**
1. Usuario solicita reset con su email
2. Sistema genera token único (válido 1 hora)
3. Email enviado con link para resetear
4. Usuario usa el link y establece nueva contraseña

---

### 💬 2. Sistema de Comentarios

**Endpoints:**
- `POST /api/comments/incident/:incidentId` - Crear comentario
- `GET /api/comments/incident/:incidentId` - Ver comentarios de un incidente
- `GET /api/comments/my-comments` - Mis comentarios
- `PUT /api/comments/:id` - Actualizar comentario
- `DELETE /api/comments/:id` - Eliminar comentario

**Características:**
- ✅ Comentarios con/sin imágenes (máx 2 por comentario)
- ✅ Notificación por email al dueño del incidente
- ✅ Paginación de comentarios
- ✅ Edición con marca "edited"
- ✅ Solo el autor puede editar/eliminar

---

## 🧪 Cómo Probar en Postman

### 📋 Paso 1: Instalar Dependencias

```bash
cd backend
npm install
```

**Nuevas dependencias agregadas:**
- `nodemailer` - Para enviar emails
- `crypto` - Para generar tokens seguros (built-in)

---

### 📧 Paso 2: Configurar Email

Edita `backend/.env` y configura tu email:

#### **Opción A: Gmail (Recomendado para desarrollo)**

1. Ve a tu cuenta de Google: https://myaccount.google.com/security
2. Activa "Verificación en 2 pasos"
3. Genera una "Contraseña de aplicación":
   - Busca "Contraseñas de aplicaciones"
   - Selecciona "Correo" y "Windows Computer"
   - Copia la contraseña generada (16 caracteres)

4. En `.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx  # ← Contraseña de aplicación
EMAIL_FROM=Pet Incident App <tu-email@gmail.com>
```

#### **Opción B: Mailtrap (Para testing sin enviar emails reales)**

1. Crea cuenta gratis en: https://mailtrap.io/
2. Copia las credenciales SMTP

```env
EMAIL_HOST=sandbox.smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=tu-username-mailtrap
EMAIL_PASSWORD=tu-password-mailtrap
EMAIL_FROM=Pet Incident App <noreply@petincident.com>
```

---

### 🚀 Paso 3: Reiniciar Docker

```bash
docker-compose down
docker-compose up --build
```

---

### 📬 Paso 4: Importar Colección en Postman

1. Abre Postman
2. Import → Selecciona `postman-collection-v2.json`
3. Crea environment "Pet Incident Local" con:
   - `baseUrl`: http://localhost:5000
   - `token`: (se llena automáticamente)
   - `incidentId`: (se llena automáticamente)
   - `commentId`: (se llena automáticamente)
   - `resetToken`: (lo copias del email)

---

## 🎯 Tests en Orden

### **Test 1: Forgot Password** 📧

1. `POST /api/auth/forgot-password`
```json
{
  "email": "test@ejemplo.com"
}
```

2. ✅ Revisa tu email (o Mailtrap)
3. Copia el **token** del link (después de `/reset-password?token=`)
4. Guárdalo en la variable `{{resetToken}}` de Postman

---

### **Test 2: Reset Password** 🔐

1. `POST /api/auth/reset-password/{{resetToken}}`
```json
{
  "password": "nuevaPassword123"
}
```

2. ✅ Contraseña cambiada exitosamente
3. Ahora puedes hacer login con la nueva contraseña

---

### **Test 3: Crear Comentario** 💬

Primero necesitas un incidente:

1. Login → Upload imagen → Crear incidente (como antes)
2. Guarda el `incidentId`

3. `POST /api/comments/incident/{{incidentId}}`
```json
{
  "content": "Vi a un perro parecido cerca del parque ayer!",
  "imageUrls": []
}
```

4. ✅ Comentario creado
5. ✅ El dueño del incidente recibe email (si no eres tú mismo)

---

### **Test 4: Ver Comentarios** 📋

`GET /api/comments/incident/{{incidentId}}`

Respuesta:
```json
{
  "status": "success",
  "data": {
    "comments": [
      {
        "_id": "...",
        "content": "Vi a un perro parecido...",
        "user": {
          "fullName": "Usuario Test",
          "photoURL": "..."
        },
        "createdAt": "2025-11-17T...",
        "isEdited": false
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "pages": 1
    }
  }
}
```

---

### **Test 5: Actualizar Comentario** ✏️

1. Guarda el `_id` del comentario en `{{commentId}}`

2. `PUT /api/comments/{{commentId}}`
```json
{
  "content": "Actualización: Lo vi hoy también en la misma zona!"
}
```

3. ✅ Comentario actualizado
4. ✅ Marca `isEdited: true`

---

### **Test 6: Mis Comentarios** 📱

`GET /api/comments/my-comments`

Ver todos tus comentarios en diferentes incidentes.

---

### **Test 7: Eliminar Comentario** 🗑️

`DELETE /api/comments/{{commentId}}`

Solo puedes eliminar tus propios comentarios.

---

## 📧 Ejemplos de Emails

### **Email de Reset Password:**

```
🐾 Pet Incident App
Recuperación de Contraseña

Hola Usuario Test,

Recibimos una solicitud para restablecer tu contraseña.

[Restablecer Contraseña]  ← Botón clickeable

Este enlace expira en 1 hora.
```

### **Email de Nuevo Comentario:**

```
🐾 Pet Incident App
Nuevo Comentario en tu Incidente

Hola María García,

Carlos López comentó en tu incidente de Max:

"Vi a un perro parecido cerca del parque ayer!"

Inicia sesión en la app para ver el comentario completo.
```

---

## 🔐 Seguridad Implementada

✅ **Reset Token:**
- Hash SHA256 del token en base de datos
- Expira en 1 hora
- Se elimina después de usarlo
- Un solo uso

✅ **Comentarios:**
- Solo autenticados pueden comentar
- Solo el autor puede editar/eliminar
- Validación de longitud (1-1000 caracteres)
- Máximo 2 imágenes por comentario

✅ **Emails:**
- No revela si el email existe (forgot password)
- HTML sanitizado
- Templates profesionales

---

## 📊 Nuevos Modelos

### **Comment Schema:**
```javascript
{
  incidentId: ObjectId,
  userId: ObjectId,
  content: String (1-1000 chars),
  imageUrls: [String] (max 2),
  isEdited: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### **User Schema (actualizado):**
```javascript
{
  ...existing,
  resetPasswordToken: String,
  resetPasswordExpire: Date
}
```

---

## 🎨 Próximos Pasos Sugeridos

1. ✅ Probar forgot/reset password
2. ✅ Probar comentarios en varios incidentes
3. ✅ Verificar emails en tu inbox
4. ⏳ Implementar notificaciones push (próximo)
5. ⏳ Sistema de favoritos
6. ⏳ Búsqueda avanzada

---

## 🐛 Troubleshooting

### Email no llega:
- ✅ Verifica credenciales en `.env`
- ✅ Usa Mailtrap para testing
- ✅ Revisa spam/junk
- ✅ Check logs del servidor

### Error "Comment not found":
- ✅ Verifica que el `commentId` sea correcto
- ✅ Solo puedes editar tus propios comentarios

### Error "Incident not found":
- ✅ Crea un incidente primero
- ✅ Guarda el `incidentId` en Postman

---

¡Todo listo para probar! 🚀
