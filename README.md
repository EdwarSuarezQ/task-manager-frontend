# Gestor de Tareas · Frontend

[![CI](https://github.com/EdwarSuarezQ/task-manager-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/EdwarSuarezQ/task-manager-frontend/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

Aplicación web para organizar tareas personales: crea, edita y completa tareas, recibe avisos de vencimiento y sigue tu progreso desde un panel.

**[Ver la aplicación en vivo](https://mi-gestor-de-tareas.vercel.app)** · Pulsa **Entrar como demo** para probarla sin registrarte.

API: [task-manager-backend](https://github.com/EdwarSuarezQ/task-manager-backend)

![Portada](docs/portada.jpg)

---

## Capturas

| Panel principal | Lista de tareas |
|---|---|
| ![Panel principal](docs/panel.jpg) | ![Lista de tareas](docs/tareas.jpg) |

| Carga con esqueletos |
|---|
| ![Esqueletos de carga en el panel principal](docs/esqueleto.jpg) |

<p align="center">
  <img src="docs/movil.jpg" alt="Portada en móvil" width="260">
  &nbsp;&nbsp;
  <img src="docs/movil-tareas.jpg" alt="Lista de tareas en móvil" width="260">
  &nbsp;&nbsp;
  <img src="docs/movil-esqueleto.jpg" alt="Esqueletos de carga en móvil" width="260">
</p>

## Funcionalidades

- **Acceso:** registro, inicio de sesión y botón **Entrar como demo** sin credenciales.
- **Panel:** total de tareas, completadas, pendientes, vencidas, las que vencen hoy y porcentaje de avance.
- **Tareas:** crear, editar, ver el detalle, marcar como completada y eliminar, con fecha y hora de entrega.
- **Notificaciones:** campana con avisos de tareas vencidas, que vencen hoy y mañana.
- **Perfil y configuración:** editar nombre y correo, cambiar la contraseña y eliminar la cuenta.
- **Administración:** gestión de usuarios (bloquear, eliminar y cambiar rol) para administradores.
- **Diseño adaptable:** menú hamburguesa en móvil.
- **Esqueletos de carga:** mientras llegan los datos, el panel, la lista, el formulario, el detalle y la administración muestran bloques grises con la forma del contenido, en lugar de «No hay tareas» o contadores en 0.
- **Servidor dormido:** si la API tarda más de 3 s en responder, aparece el aviso «Despertando el servidor…».

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 18, React Router 7, Tailwind CSS, lucide-react |
| Formularios | react-hook-form |
| Peticiones | axios (con token JWT) |
| Fechas | dayjs |
| Calidad | ESLint |
| CI / despliegue | GitHub Actions, Vercel |

---

## Instalación local

Requisitos: Node.js 22 o superior y la [API](https://github.com/EdwarSuarezQ/task-manager-backend) en ejecución.

```bash
git clone https://github.com/EdwarSuarezQ/task-manager-frontend.git
cd task-manager-frontend
npm install
cp .env.example .env   # pon la URL de tu API
npm run dev
```

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API, incluido el prefijo `/api` (por ejemplo `http://localhost:8000/api`) |

Recuerda añadir la URL del frontend a `CORS_ORIGIN` en el `.env` de la API.

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run build` | Compila la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la compilación |
| `npm run lint` | Revisa el código con ESLint |

GitHub Actions ejecuta `lint` y `build` en cada pull request.

## Estructura

```
src/
├── api/          # Cliente axios y peticiones a la API
├── components/   # Navbar, tarjetas de tarea, paginación, aviso del servidor
├── context/      # Estado global: autenticación, tareas y notificaciones
├── pages/        # Portada, login, registro, tareas, perfil, ajustes y administración
├── App.jsx       # Rutas
└── main.jsx      # Punto de entrada
docs/             # Capturas del README
```

## Autor

**Edwar Suárez** · [GitHub](https://github.com/EdwarSuarezQ)

[Ver](https://mi-gestor-de-tareas.vercel.app/)
