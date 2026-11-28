# 🛒 TAM - Minimarket

**TAM** ("Todo A La Mano") es un minimarket en línea hecho con React y TypeScript. Permite iniciar sesión, explorar productos por categoría, buscarlos, armar un carrito de compras y completar un formulario de envío.

## ✨ Funcionalidades

- **Inicio de sesión** con validación de campos y rutas protegidas (inicio, carrito y envío requieren sesión).
- **Catálogo de productos** con filtro por categoría y buscador.
- **Carrito de compras**: agregar productos, aumentar o disminuir la cantidad de uno en uno y eliminar. El carrito se conserva al recargar la página y se vacía al cerrar sesión.
- **Resumen de compra** con subtotal, costo de envío y total.
- **Formulario de envío** con selección de distrito.
- **Diseño responsivo** para celular, tablet y escritorio.

## 🔑 Usuario de prueba

El login usa la API pública [DummyJSON](https://dummyjson.com), por lo que solo funcionan los usuarios que existen allí. Puedes ingresar con:

| Usuario  | Clave        |
| -------- | ------------ |
| `emilys` | `emilyspass` |

Más usuarios en <https://dummyjson.com/users> (cada uno trae su `username` y `password`).
El usuario debe tener al menos 3 caracteres y la clave al menos 8.

## 🔨 Tecnologías

- **React 18** + **TypeScript**
- **Vite** como herramienta de desarrollo y build
- **React Router 7** para la navegación
- **Context API + useReducer** para el estado global (carrito, categorías, búsqueda, visibilidad)
- **CSS Modules** con Flexbox y Grid
- **Jest** + **Testing Library** para las pruebas
- API de [DummyJSON](https://dummyjson.com) para productos, categorías y autenticación

## 🚀 Cómo ejecutar el proyecto

Requisitos: **Node.js 18 o superior** y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/AnaisVApolinario/FRONTEND-REACT-MINIMARKET.git
cd FRONTEND-REACT-MINIMARKET

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abre la dirección que muestra la terminal (normalmente <http://localhost:5173>) e inicia sesión con el usuario de prueba.

### Scripts disponibles

| Comando            | Descripción                                   |
| ------------------ | --------------------------------------------- |
| `npm run dev`      | Inicia el servidor de desarrollo              |
| `npm run build`    | Genera la versión de producción en `dist/`    |
| `npm run preview`  | Previsualiza la versión de producción         |
| `npm run lint`     | Revisa el código con ESLint                   |
| `npm test`         | Ejecuta las pruebas                           |
| `npm run coverage` | Ejecuta las pruebas con reporte de cobertura  |

## 🗺️ Rutas

| Ruta         | Página                | Requiere sesión |
| ------------ | --------------------- | --------------- |
| `/login`     | Inicio de sesión      | No              |
| `/`          | Inicio y productos    | Sí              |
| `/cart`      | Carrito de compras    | Sí              |
| `/cart/form` | Formulario de envío   | Sí              |
| `*`          | Página 404            | No              |

## 📁 Estructura de carpetas

```
src/
├── __mocks__/   # Datos simulados (distritos.json)
├── assets/      # Imágenes y recursos
├── components/  # Componentes reutilizables de la interfaz
├── context/     # Estado global (carrito, categorías, búsqueda, visibilidad)
├── domain/      # Tipos, enums e interfaces (IProducts, loginType, etc.)
├── hooks/       # Hooks personalizados
├── HOC/         # withAuth: protege las rutas que requieren sesión
├── pages/       # Páginas: Home, Cart, Envio, Login, NotFound
├── proxy/       # apiService: llamadas a la API
├── router/      # Definición de rutas
└── utils/       # Validaciones y layout general (Header, Footer y Outlet)
```

### Componentes principales

- `Header`, `Nav`, `HeaderRightIcons`, `SearchBox`: encabezado, navegación y buscador.
- `Banner`: portada con el mensaje principal.
- `ProductList`, `Card`, `ProductQuantity`, `CounterButton`: catálogo y selección de cantidad.
- `CartProducts`, `CartItem`, `resumenM`: carrito y resumen de compra.
- `FormEnvio`, `DropdownList`: formulario de envío con distritos.
- `Login`, `ForgotPassword`, `Alert`, `Input`: autenticación y avisos.
- `Footer`, `Loader`, `Logo`, `Icon`, `Button`: elementos de apoyo.

### Hooks personalizados

- `useFetchProducts` / `useFetchCategories`: obtienen los datos de la API.
- `useFilteredProducts`: aplica categoría y búsqueda.
- `useForm`: manejo y validación de formularios.
- `useDistrict`: carga los distritos para el envío.
- `useIsDesktop`, `useMenuToggle`, `useIconEventHandle`: comportamiento del encabezado y del menú.

### Autor

Desarrollado por **Anais Valverde**