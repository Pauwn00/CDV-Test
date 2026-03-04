# DECISIONES del Proyecto

En esta sección se documentan las decisiones técnicas y de diseño tomadas durante el desarrollo de la prueba técnica.

## Framework Frontend

- Se eligió **React** (versión 18) debido a su amplia adopción, facilidad para crear componentes reutilizables y su compatibilidad con Vite.
- Vite se utilizó como bundler por su rapidez durante el desarrollo y configuración mínima.

## Autenticación Mock

- Se implementó un sistema de autenticación completamente **falso (mock)**. Cualquier combinación de usuario/contraseña valida el acceso.
- La lógica se maneja en el frontend y se guarda un objeto de sesión en `localStorage`.
- Esta decisión reduce la complejidad y permite enfocarse en la interfaz en lugar de crear un backend.

## Administración de Estado

- La gestión de la sesión se realizó con el estado local de React (`useState`) en el componente `App.jsx`.
- Se utiliza `useEffect` para sincronizar el estado con `localStorage` y mantener la sesión persistente.

## Protección de Rutas

- No se usó un router (React Router) para mantener el proyecto liviano. En su lugar, el componente `App` renderiza condicionalmente `LoginForm` o `Dashboard` según el estado `user`.
- Esto simplifica la estructura y evita dependencias adicionales.

## Estructura de Archivos y Componentes

- Se separaron los estilos CSS de cada componente para mantener claridad.
- Todos los componentes se colocaron bajo `src/components` siguiendo una convención simple.

## Validación de Formularios

- La validación es mínima: solo se comprueba que los campos no estén vacíos antes de "autenticar".
- Se asumió que la ausencia de validación real es aceptable en esta prueba técnica.

## Dependencias

- Solo se instalaron dependencias estrictamente necesarias: `react`, `react-dom` y las herramientas de Vite.
- No se agregaron librerías de UI ni utilidades externas para mantener el proyecto sencillo.

