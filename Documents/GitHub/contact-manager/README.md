# Contact Manager — Code 301, Módulo 1

Aplicación de agenda de contactos desarrollada con React, Vite, JavaScript y React Router. Integra los requisitos de los laboratorios 01, 02, 03 y 04 en una sola aplicación.

**Autor:** Yosidel Huamani Mucha  
**Versión:** 1.0  
**Módulo:** Code 301 — Módulo 1

## Requisitos

- Node.js compatible con la versión de Vite instalada.
- pnpm.

## Instalación y ejecución

Desde la carpeta raíz del proyecto:

```bash
pnpm install
pnpm add react-router-dom
pnpm dev
```

Para comprobar la compilación de producción:

```bash
pnpm build
pnpm preview
```

## Funcionalidades incluidas

### Laboratorio 01 — Agenda de Contactos con React

- Proyecto React creado con Vite.
- Componentes `Header`, `ContactCard`, `ContactList`, `Footer` y `Copyright`.
- Copyright con año actual dinámico.
- Estilos inline en Header y tarjetas.
- Variables CSS de tema: `--primary`, `--secondary` y `--accent`.
- Alias `@` configurado para importar desde `src`.

### Laboratorio 02 — JSX, componentes y props

- `ContactCard` recibe `id`, `name`, `phone`, `email`, `isFavorite` y `role` mediante props.
- `ContactList` renderiza con `.map()` y `key={contact.id}`.
- Estilos condicionales para contactos favoritos.
- Componente `Badge` que recibe `text` y `color`.
- Contadores de contactos y favoritos.
- Filtro para mostrar solo favoritos.

### Laboratorio 03 — State con useState

- Estado de contactos administrado con `useState` en `App`.
- Agregar contactos.
- Eliminar contactos con confirmación.
- Limpiar todos los contactos con confirmación.
- Alternar el estado de favorito.
- Mostrar el último contacto seleccionado.
- Actualizaciones inmutables con `map`, `filter` y spread.

### Laboratorio 04 — Routing con React Router

- Rutas `/`, `/about`, `/contact/:id`, `/search?q=ana` y ruta 404.
- Navegación con `NavLink`, `Link` y `useNavigate`.
- Parámetros dinámicos con `useParams`.
- Búsqueda por nombre con `useSearchParams`.
- Botones Anterior y Siguiente en el detalle.
- Breadcrumbs clickeables.
- Cuenta regresiva de cinco segundos y redirección desde 404.
- Transición visual fade al cambiar de ruta.

## Estructura principal

```text
src/
├── components/
│   ├── Badge.jsx
│   ├── Breadcrumbs.jsx
│   ├── ContactCard.jsx
│   ├── ContactList.jsx
│   ├── Copyright.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── Navbar.jsx
├── pages/
│   ├── AboutPage.jsx
│   ├── ContactDetailPage.jsx
│   ├── HomePage.jsx
│   └── NotFoundPage.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Rutas para probar

| URL | Resultado |
|---|---|
| `/` | Inicio y lista de contactos |
| `/about` | Acerca de |
| `/contact/1` | Detalle de Ana García |
| `/contact/2` | Detalle de Carlos López |
| `/contact/3` | Detalle de María Torres |
| `/search?q=ana` | Búsqueda por nombre |
| `/ruta-inexistente` | Página 404 con redirección |

## Reflexiones de los laboratorios

### Laboratorio 02

**¿Qué ventaja tiene separar la UI en componentes?**  
Permite reutilizar partes de la interfaz, mantener el código organizado, facilitar las pruebas y modificar un componente sin tener que reescribir toda la aplicación.

**¿Por qué las props fluyen de padre a hijo?**  
Porque el componente padre es quien entrega los datos al hijo. Este flujo unidireccional hace que sea más fácil identificar de dónde vienen los datos y mantener un comportamiento predecible.

**¿Qué pasa si olvidas la prop key en el map()?**  
React muestra una advertencia porque no puede identificar de forma estable cada elemento de la lista. Esto puede dificultar la actualización correcta de elementos cuando la lista cambia.

### Laboratorio 03

**¿Por qué usamos `[...contacts, newContact]` en lugar de `contacts.push()`?**  
Porque el spread crea un array nuevo y respeta la inmutabilidad. `push()` modifica el array existente y no es la forma adecuada de actualizar el estado de React.

**¿Qué sucede si olvidamos el key en el map()?**  
React muestra una advertencia y pierde una referencia estable para reconciliar los elementos de la lista.

**¿Cuándo se ejecuta el valor inicial de useState?**  
Se utiliza al inicializar el estado del componente, en su primer renderizado. Los siguientes renderizados conservan el estado actualizado, no vuelven a aplicar el valor inicial.

### Laboratorio 04

**¿Por qué usar Link en lugar de `<a href>`?**  
`Link` realiza la navegación dentro de la aplicación React Router sin provocar una recarga completa del documento. Un enlace HTML tradicional normalmente solicita otra página al navegador.

**¿Qué ventaja tiene useParams sobre pasar datos por props?**  
Permite leer los parámetros dinámicos de la URL, por ejemplo el ID de `/contact/2`. Así se puede abrir directamente el detalle de un contacto mediante su dirección.

**¿Cuándo usarías useNavigate en lugar de Link?**  
Cuando la navegación debe ocurrir como resultado de una acción o lógica del programa, por ejemplo después de seleccionar un contacto o al terminar la cuenta regresiva de la página 404. Para enlaces normales de navegación es preferible Link o NavLink.

## Antes de entregar

- Reemplaza en `src/components/Footer.jsx` el texto de contacto pendiente por tu correo y teléfono reales, si el profesor exige esos datos.
- Comprueba las rutas anteriores en el navegador.
- Ejecuta `pnpm build` y verifica que termine sin errores.
- Actualiza el enlace al repositorio remoto de GitHub en la plataforma de entrega.
