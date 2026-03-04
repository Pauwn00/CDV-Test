# Sistema de Login Básico - React

Un proyecto básico de autenticación de usuarios con React y Vite.

## Características

- Formulario de login con validación
- Protección de rutas (solo usuarios autenticados pueden ver el contenido)
- Sesión persistente con localStorage
- Interfaz responsiva y moderna
- Cerrar sesión
- Mock de autenticación (sin backend real)

## 📋 Estructura del Proyecto

```
src/
├── components/
│   ├── LoginForm.jsx       # Componente del formulario de login
│   ├── LoginForm.css       # Estilos del login
│   ├── Dashboard.jsx       # Componente de bienvenida (después del login)
│   └── Dashboard.css       # Estilos del dashboard
├── App.jsx                 # Componente principal con lógica de autenticación
├── App.css                 # Estilos globales
└── main.jsx               # Punto de entrada de React
```

## Cómo Funciona la Autenticación

### 1. **Sistema Mock (Sin Backend)**
   - Acepta **cualquier usuario y contraseña**
   - Los datos se guardan en `localStorage` durante la sesión
   - No hay validación contra un servidor

### 2. **Flujo de Autenticación**
   1. Usuario accede a la app
   2. Se muestra el componente `LoginForm`
   3. Usuario ingresa usuario y contraseña
   4. Si los campos no están vacíos, se considera autenticado
   5. Se guarda el usuario en `localStorage`
   6. Se muestra el componente `Dashboard`
   7. Al cerrar sesión, se borran los datos de `localStorage`

### 3. **Persistencia de Sesión**
   - Al recargar la página, la app verifica `localStorage`
   - Si hay un usuario guardado, permanece autenticado
   - Si no hay sesión, vuelve al formulario de login

## Instalación y Ejecución

### Requisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Pasos

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**
   - La app estará disponible en: `http://localhost:5173`

### Credenciales de Prueba
Con el sistema mock puedes usar cualquier combinación:
- Usuario: `admin` | Contraseña: `1234`
- Usuario: `usuario@test.com` | Contraseña: `cualquier cosa`
- Usuario: `test` | Contraseña: `password`

## Tecnologías Utilizadas

- **React 18** - Librería de interfaz de usuario
- **Vite** - Build tool rápido
- **CSS3** - Estilos y animaciones
- **localStorage** - Persistencia de datos

## Notas Importantes

- Este es un **sistema mock sin backend real**
- Los datos se guardan solo en el navegador local
- No hay encriptación de contraseñas (es solo una demostración)
- Para producción, implementa autenticación real con JWT u OAuth

---

Desarrollado como prueba técnica - 2026
