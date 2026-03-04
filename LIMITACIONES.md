# LIMITACIONES del Proyecto

Este apartado detalla lo que falta para que esta aplicación pueda considerarse apta para un entorno de producción real.

## Seguridad

- **Autenticación inexistente:** el sistema acepta cualquier credencial sin verificación. En producción se necesita un backend seguro con **bcrypt**, **JWT**, o integración con un servicio OAuth.
- **Almacenamiento en texto plano:** los datos de sesión se guardan en `localStorage` sin cifrar. Las credenciales deben guardarse en cookies seguras o en la base de datos con encriptación.
- **No hay protección CSRF/XSS:** actualmente la app no evita ataques de inyección; sería necesario implementar sanitización y cabeceras HTTP adecuadas.

## Arquitectura y Escalabilidad

- **Sin backend ni API:** falta un servidor para manejar usuarios, roles, permisos y comunicaciones con bases de datos.
- **No hay gestión de rutas:** la navegación condicional es rudimentaria; un router como React Router sería esencial para múltiples páginas.
- **Estado limitado:** se usa solo `useState` en el componente principal. En una app grande hay que considerar Redux, Context API, o soluciones como Zustand.

## Validación y UX

- **Validación mínima:** no se hacen comprobaciones de formato (e-mail válido, longitud de contraseña, etc.) ni feedback avanzado.
- **Sin manejo de errores reales:** la app no distingue entre tipos de fallos ni proporciona mensajes adecuados.
- **Accesibilidad:** no se incorporaron atributos ARIA, etiquetas `label` apropiadas ni pruebas de accesibilidad.

## Dependencias y Build

- **Ausencia de testing:** no hay pruebas unitarias, de integración ni E2E. Para producción se necesita Jest/React Testing Library y posiblemente Cypress o Playwright.
- **Sin linters ni formateadores:** no se configuraron ESLint/Prettier, lo que puede llevar a inconsistencias.
- **Optimización de assets:** imágenes, CSS y JS no están minificados ni versionados.

---

Estas limitaciones describen los pasos necesarios antes de considerar el proyecto listo para un despliegue real. Cada punto requiere diseño y desarrollo adicionales.