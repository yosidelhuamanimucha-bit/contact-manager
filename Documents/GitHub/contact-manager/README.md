# Contact Manager — Code 301, Módulos 1 y 2

Aplicación de agenda desarrollada con React, Vite, JavaScript y React Router. Esta versión integra los laboratorios 01–08 en un solo proyecto: componentes, props, estado, routing, asincronismo, Service Layer, formularios y CRUD completo.

**Autor:** Yosidel Huamani Mucha  
**Curso:** Code 301  
**Módulos:** 1 y 2

## Requisitos

- Node.js compatible con la versión de Vite del proyecto.
- pnpm.
- Acceso a Internet para consumir la API del laboratorio.

> Este paquete contiene el código fuente actualizado. Conserva el `package.json`, `pnpm-lock.yaml` y `node_modules` de tu proyecto original; no los reemplaces por otros archivos.

## Configuración

1. Copia los archivos de este paquete dentro de la carpeta original `contact-manager`.
2. Crea o verifica el archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://entermocks.vercel.app/api/contacts
```

3. Instala dependencias si es necesario y ejecuta:

```bash
pnpm install
pnpm dev
```

4. Para verificar la compilación de producción:

```bash
pnpm build
```

Si Vite ya está ejecutándose, detén el servidor con `Ctrl + C` antes de volver a iniciarlo.

## API utilizada

- `GET VITE_API_URL` — listar contactos.
- `POST VITE_API_URL` — crear contacto.
- `PUT VITE_API_URL/:id` — actualizar contacto.
- `DELETE VITE_API_URL/:id` — eliminar contacto.

El código espera los campos `id`, `fullname`, `phonenumber`, `email` y `type` utilizados en los ejemplos de los laboratorios. El Service Layer también normaliza variantes frecuentes (`_id`, `fullName`, `name`, `phoneNumber`, `phone`, `role`) y acepta respuestas como un array directo o un array dentro de `contacts`, `data`, `body` o `results`.

La documentación proporcionada por el curso está en <https://entermocks.vercel.app/api-docs>. Si el servidor de la API cambia su contrato, revisa allí la respuesta real y ajusta `src/services/contactService.js`.

## Funcionalidades incluidas

### Módulo 1 — Laboratorios 01–04

- Componentes reutilizables: `Header`, `ContactCard`, `ContactList`, `Footer`, `Copyright` y `Badge`.
- JSX, props, destructuring, `.map()`, `key` y estilos condicionales para favoritos.
- Tema CSS con variables `--primary`, `--secondary` y `--accent`.
- Alias `@` configurado en Vite.
- Navegación con `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useNavigate` y `useParams`.
- Detalle dinámico `/contact/:id`, página About, búsqueda por query params y página 404 con redirección.

### Módulo 2 — Laboratorio 05: Asincronismo y promesas

- Promesa de inicialización y splash screen de 3 segundos.
- Función de simulación `loadAppData()`.
- Consumo asíncrono de la API con `fetch`, `async/await`, `try/catch` y `finally`.
- Estados loading, error y empty state.
- Retry automático de una vez para errores de red y respuestas 5xx, con espera de 2 segundos.

### Laboratorio 06: Service Layer y carga automática

- Clase `ContactService` e instancia `contactService`.
- Funciones exportadas `fetchContacts()` y `getErrorMessage()` para mantener la interfaz usada en el laboratorio.
- Carga automática al montar el proveedor de contactos.
- Botón de actualización, estadísticas de requests, timestamp de última carga y búsqueda local.
- Auto-refresh configurable cada 30 segundos.
- Skeleton loading.

### Laboratorio 07: Formularios y operaciones CRUD

- `ContactForm.jsx` con inputs controlados y envío POST.
- `ContactEditForm.jsx` con campos precargados y actualización PUT.
- Estados de guardado, éxito y error.
- Actualización del listado después de crear o editar.
- Validación previa al envío y confirmación al descartar cambios del formulario de edición.
- Botón de edición explícito en cada tarjeta.

### Laboratorio 08: Validación, CRUD completo y retos

- Validación touched/dirty con errores al salir del campo y bordes rojos/verdes.
- DELETE con diálogo de confirmación y estado de eliminación.
- Favoritos persistidos en `localStorage` mediante `src/utils/storage.js`.
- Búsqueda en tiempo real por nombre, teléfono o correo, sin distinguir mayúsculas.
- Ordenamiento A–Z y Z–A con `localeCompare()` en español.
- Contador “Mostrando X de Y contactos” y estado sin resultados.
- Persistencia del último término de búsqueda y ordenamiento.

## Estructura principal

```text
src/
├── components/
│   ├── Badge.jsx
│   ├── Breadcrumbs.jsx
│   ├── ContactCard.jsx
│   ├── ContactEditForm.jsx
│   ├── ContactForm.jsx
│   ├── ContactList.jsx
│   ├── ContactSkeleton.jsx
│   ├── Copyright.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Navbar.jsx
│   └── SplashScreen.jsx
├── context/
│   └── ContactsContext.jsx
├── pages/
│   ├── AboutPage.jsx
│   ├── ContactDetailPage.jsx
│   ├── HomePage.jsx
│   ├── NotFoundPage.jsx
│   └── SearchPage.jsx
├── services/
│   └── contactService.js
├── utils/
│   ├── initializer.js
│   ├── storage.js
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```

## Rutas para probar

| URL | Resultado |
|---|---|
| `/` | Inicio, formulario y agenda de contactos |
| `/search?q=ana` | Búsqueda mediante query param |
| `/contact/:id` | Detalle dinámico del contacto |
| `/about` | Información del proyecto |
| `/cualquier-ruta-inexistente` | Página 404 y redirección al inicio |

## Preferencias locales

Los favoritos, la búsqueda y el ordenamiento se guardan en `localStorage` del navegador. Los favoritos no se envían a la API, tal como pide el Laboratorio 08: son propiedades locales que se combinan con los contactos obtenidos del servidor.

## Entrega del Módulo 2

1. Ejecuta `pnpm build` y comprueba que no existan errores.
2. Prueba crear, editar y eliminar un contacto con la API.
3. Marca un contacto como favorito, recarga y comprueba que siga marcado.
4. Prueba búsqueda, orden A–Z/Z–A, contador y estado vacío.
5. Graba un GIF o captura que muestre carga automática, creación, edición y eliminación.
6. Sube los cambios al repositorio y actualiza el README si agregas más datos de entrega.
7. Antes de entregar, completa en `src/components/Footer.jsx` tu correo y teléfono si el profesor requiere esos datos.
8. Despliega en Netlify si el curso solicita una URL pública.

## Comandos Git sugeridos

Usa la rama que corresponda al flujo indicado por tu profesor. Para la entrega final del laboratorio 08, las instrucciones proponen:

```bash
git add .
git commit -m "feat: add validation, delete, and localStorage"
git push origin lab08-validacion-persistencia
```

Después crea un Pull Request hacia `main` y actualiza el despliegue de Netlify.
