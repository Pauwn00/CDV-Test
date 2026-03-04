# ❓ PREGUNTAS FRECUENTES (FAQ)

## 🔴 Problemas de Instalación

### P: ¿Cómo instalo Node.js?
**R:** 
1. Ve a https://nodejs.org/
2. Descarga la versión **LTS**
3. Ejecuta el instalador
4. Reinicia tu terminal/PowerShell
5. Verifica con: `node --version` y `npm --version`

---

### P: npm no funciona incluso después de instalar Node.js
**R:** 
- Reinicia completamente tu terminal
- Cierra VS Code y reabre
- Intenta en PowerShell en lugar de CMD
- Verifica el PATH: `echo $env:Path`

---

### P: ¿Recibo error "EACCES" al instalar?
**R:** 
- En Windows no debería pasar
- En Mac/Linux: intenta `sudo npm install`
- O usa `nvm` para gestionar Node.js

---

## 💡 Preguntas sobre Funcionalidad

### P: ¿Por qué cualquier usuario/contraseña funciona?
**R:** Es un sistema **MOCK (simulado)**. Se acepta cualquier combinación porque está diseñado para pruebas. Para producción, necesitas conectarlo a un backend real que valide contra una base de datos.

---

### P: ¿Dónde se guardan mis datos de login?
**R:** En `localStorage` del navegador. Esto significa:
- ✓ Se guardan localmente
- ✓ Persisten si recarga la página
- ✗ Se pierden si limpia caché/cookies
- ✗ No se envían a ningún servidor (por ahora)

---

### P: ¿Qué pasa si cierro el navegador?
**R:** Depende de tu navegador:
- La mayoría: Los datos persisten en `localStorage`
- Si usas "navegación privada": Se limpian al cerrar
- Los datos NUNCA se envían a internet (solo en localhost)

---

### P: ¿Puedo ver la contraseña en texto plano?
**R:** **NO**, está protegida:
- El campo tiene `type="password"` 
- En `localStorage` se guarda solo el usuario
- Las contraseñas NO se guardan

---

### P: ¿Cómo cambio los colores?
**R:** Edita los archivos CSS:
- `index.html` - Gradiente de fondo principal
- `src/components/LoginForm.css` - Estilos del login
- `src/components/Dashboard.css` - Estilos del dashboard

Busca colores como:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

---

### P: ¿Cómo agrego más campos al login?
**R:** En `src/components/LoginForm.jsx`:

```javascript
// Agregar estado
const [email, setEmail] = useState('')

// Agregar input
<div className="form-group">
  <label htmlFor="email">Email</label>
  <input
    id="email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="tu@email.com"
  />
</div>

// Validar en handleSubmit
if (!email.includes('@')) {
  setError('Email inválido')
  return
}
```

---

## 🔄 Preguntas sobre Backend

### P: ¿Cómo conecto un backend real?
**R:** Hay un archivo completo: [GUIA_AUTENTICACION_REAL.md](GUIA_AUTENTICACION_REAL.md)

Resumen rápido:
1. Tu backend debe tener `POST /api/login`
2. Recibe `{username, password}`
3. Responde con `{user: {...}, token: "..."}`
4. Actualiza [App.jsx](src/App.jsx) la función `handleLogin`

---

### P: ¿Qué backend debo usar?
**R:** Cualquiera. Ejemplos:
- **Node.js**: Express, Nest.js
- **Python**: Django, Flask, FastAPI
- **Java**: Spring Boot
- **C#**: ASP.NET Core
- **PHP**: Laravel, Symfony
- **Go**: Gin, Echo

El frontend no importa qué uses, solo que tenga estos endpoints.

---

### P: ¿Debo usar JWT?
**R:** No es obligatorio, pero es recomendado porque:
- ✓ Sin estado (stateless)
- ✓ Escalable
- ✓ Seguro
- ✗ Un poco más complejo

Alternativas:
- Sessions + cookies
- OAuth2
- OpenID Connect

---

### P: ¿Cómo protejo contraseñas en el backend?
**R:** NUNCA guardes contraseñas en texto plano:

```python
# ❌ NUNCA HAGAS ESTO
user.password = "1234"  

# ✓ USA BCRYPT O SIMILAR
from bcrypt import hashpw, checkpw
hashed = hashpw(password.encode(), bcrypt.gensalt())
```

---

## 🎨 Preguntas sobre Estilo

### P: ¿Por qué se ve pixelado en móvil?
**R:** Revisa el archivo `index.html`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

Debe estar presente para que sea responsive.

---

### P: Quiero cambiar la fuente
**R:** En `index.html`, modifica:
```css
body {
  font-family: 'Mi Fuente', sans-serif;
}
```

Ejemplos de fuentes:
- Arial (segura)
- 'Segoe UI' (moderna)
- 'Inter', 'Roboto' (Google Fonts)

---

### P: ¿Cómo agrego un logo?
**R:** En [Dashboard.jsx](src/components/Dashboard.jsx):

```javascript
<div className="navbar-content">
  <img src="/logo.png" alt="Logo" style={{ height: '40px' }} />
  <h1 className="navbar-title">Mi Aplicación</h1>
  {/* ... */}
</div>
```

Guarda la imagen en la carpeta `public/`.

---

## 🐛 Problemas Comunes

### P: "Module not found" error
**R:** Ejecuta:
```bash
rm -rf node_modules
npm install
```

---

### P: Puerto 5173 ya está en uso
**R:** Modifica `vite.config.js`:
```javascript
server: {
  port: 3000  // O cualquier puerto libre
}
```

---

### P: Los cambios no se ven al guardar
**R:** 
- Verifica que `npm run dev` está corriendo
- El navegador debería recargar automáticamente
- Si no, recarga manualmente (F5)

---

### P: Recibo error de CORS al conectar backend
**R:** Tu backend debe permitir peticiones del frontend:

**Node.js + Express:**
```javascript
const cors = require('cors');
app.use(cors());
```

**Python + Flask:**
```python
from flask_cors import CORS
CORS(app)
```

---

## 🔒 Seguridad

### P: ¿Es seguro guardar el token en localStorage?
**R:** 
- ✓ Mejor que nada
- ✗ Mejor opción: httpOnly cookies
- En desarrollo: localStorage está bien

---

### P: ¿Qué pasa si alguien roba el token?
**R:**
- Pueden impersonar al usuario
- Por eso: usa HTTPS en producción
- Por eso: expira el token (15-60 min)
- Por eso: guarda refresh tokens separado

---

### P: ¿Necesito encriptar las contraseñas?
**R:** 
- **En tránsito**: SÍ, usa HTTPS
- **En almacenamiento**: SÍ, usa bcrypt/argon2
- **En localStorage**: NO (no se guardan contraseñas)

---

## 📱 Preguntas sobre Móvil

### P: ¿Funciona en teléfono?
**R:** 
- ✓ En desarrollo: SÍ, en `http://tu-ip:5173`
- ✓ En producción: SÍ, en el servidor

Para acceder en móvil durante desarrollo:
1. Obtén tu IP: `ipconfig` (Windows) o `ifconfig` (Mac/Linux)
2. En móvil abre: `http://192.168.x.x:5173`

---

### P: ¿Necesito app nativa?
**R:** NO, esta es una aplicación web responsiva:
- ✓ Funciona en navegador
- ✓ Funciona en móvil
- ✓ Funciona offline con Service Workers (opcional)

---

## 🚀 Producción

### P: ¿Cómo despliego esto?
**R:** Opciones:
- **Vercel**: `vercel deploy` (gratuito)
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Push a repositorio
- **Tu servidor**: Sube carpeta `dist/`

Primero, compila:
```bash
npm run build
```

---

### P: ¿Qué incluyo en `dist/`?
**R:** Todo lo que está en la carpeta `dist/` después de compilar. NO incluyas:
- `node_modules/`
- `.env`
- `vite.config.js`

---

### P: ¿Cómo hago HTTPS?
**R:** Depende del hosting:
- **Vercel/Netlify**: Automático (HTTPS gratuito)
- **Tu servidor**: Let's Encrypt (gratuito)

---

## 📞 Soporte Extra

### ¿Dónde aprendo más?
- **React**: https://react.dev
- **Vite**: https://vitejs.dev
- **JavaScript**: https://developer.mozilla.org
- **CSS**: https://developer.mozilla.org/es/docs/Web/CSS

### ¿Hay documentación?
- [README.md](README.md) - Información general
- [INSTRUCCIONES_INSTALACION.md](INSTRUCCIONES_INSTALACION.md) - Cómo instalar
- [GUIA_AUTENTICACION_REAL.md](GUIA_AUTENTICACION_REAL.md) - Conectar backend
- [DIAGRAMA_FLUJO.md](DIAGRAMA_FLUJO.md) - Flujos visuales
- Este archivo - Preguntas frecuentes

---

### ¿Aún tienes dudas?
- Revisa el código - está bien comentado
- Experimenta: Cambia cosas y ve qué pasa
- Lee los error messages (suelen ser útiles)

¡Éxito con tu proyecto! 🚀
