# Restaurante La Fortuna — Interfaces Web

Proyecto académico de maquetación y diseño de interfaces web para el restaurante de comida peruana **La Fortuna**, que incluye tanto el portal orientado al cliente (inicio, historia, carta de platos, contacto y flujo de reservaciones) como el panel administrativo de gestión (resumen, reservas, mesas, platos, horarios y reportes).

---

## Datos Académicos

| Campo | Detalle |
| :--- | :--- |
| **Institución** | Instituto IDAT |
| **Programa / Área** | Desarrollo de Sistemas Frontend y Backend |
| **Curso / Unidad Didáctica** | Desarrollo de Interfaces 2 |
| **Ciclo** | Tercer Ciclo |
| **Docente** | Darwin Fredy Lopez Sandoya |

### Integrantes del Grupo

- **Rivera Chachapoyas, Akira Aldair**
- **Aparicio Quispe, Giancarlos** 
- **Vargas Rodriguez, Bryan Steven**

---

## Tecnologías Utilizadas

- **React 19** (`create-react-app`)
- **React Router DOM v7** (navegación entre vistas y modales mediante rutas)
- **Bootstrap 5.3** (sistema de grillas, utilidades de diseño responsivo, espaciado y tipografía)
- **CSS3** (hojas de estilo modulares personalizadas para identidad visual del restaurante)
- **HTML5 Semántico**

---

## Mapa de Rutas del Proyecto

Para facilitar la revisión del proyecto, a continuación se listan todas las rutas configuradas en `src/App.js`:

### 1. Portal del Cliente (Público)

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` o `/inicio` | `Inicio.jsx` | Página principal con banner hero, selección destacada del menú y llamada a la acción. |
| `/nosotros` | `Nosotros.jsx` | Historia del restaurante, propuesta gastronómica y sección de invitación. |
| `/platos` | `Platos.jsx` | Carta completa de platos con barra de búsqueda y botones de categorías. |
| `/contacto` | `Contacto.jsx` | Mapa interactivo en Miraflores, dirección, canales de atención, horario y preguntas frecuentes. |
| `/reservaciones` | `Reservaciones.jsx` | Formulario de solicitud de reserva de mesa con selección de fecha, personas, turno y zona. |

### 2. Modales del Flujo de Reserva (Cliente)

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/confirmar-reserva` | `ConfirmarReserva.jsx` | Modal de revisión de datos de la reserva y monto total a pagar. |
| `/ingresar-tarjeta` | `IngresarTarjeta.jsx` | Modal de pasarela simulada para ingreso de datos de tarjeta. |
| `/pago-confirmado` | `PagoConfirmado.jsx` | Modal de confirmación exitosa de la reserva y pago. |

### 3. Panel Administrativo

> **Nota:** Para acceder directamente al panel administrativo desde el navegador, dirigirse a `/login` o `/resumen`.

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/login` | `Login.jsx` | Pantalla de inicio de sesión para administradores (el botón *Ingresar* redirige a `/resumen`). |
| `/resumen` | `ModuloResumen.jsx` | Dashboard general con indicadores clave y tabla de próximas reservas. |
| `/modulo-reservas` | `ModuloReservas.jsx` | Gestión de reservas registradas con filtros de búsqueda, fecha, personas, mesa y pago. |
| `/modulo-mesas` | `ModuloMesas.jsx` | Listado de mesas activas, capacidades, zonas y acciones (*Ocultar* / *Eliminar*). |
| `/agregar-mesa` | `AgregarMesa.jsx` | Modal para registrar una nueva mesa (*Nombre o número*, *Capacidad* y *Zona*). |
| `/modulo-platos` | `ModuloPlatos.jsx` | Administración de los platos de la carta con imagen, categoría, precio y estado. |
| `/agregar-plato` | `AgregarPlato.jsx` | Modal para registrar un nuevo plato en la carta con área de carga de imagen. |
| `/modulo-horarios` | `ModuloHorarios.jsx` | Configuración de días de atención, tiempo fijo de reserva, reservas por mesa y horarios. |
| `/modulo-reporte` | `ModuloReporte.jsx` | Indicadores de reservas registradas/confirmadas/canceladas y gráfico semanal de ocupación. |

---

## Estructura del Proyecto

```text
la_fortuna_interfaces/
├── public/
│   ├── img/                        # Imágenes en alta resolución de platos y banners
│   └── index.html
├── src/
│   ├── components/
│   │   ├── css/                    # Hojas de estilo organizadas por módulo/vista
│   │   │   ├── Contacto.css
│   │   │   ├── Footer.css
│   │   │   ├── Inicio.css
│   │   │   ├── Login.css
│   │   │   ├── ModalesReserva.css
│   │   │   ├── Modulos.css
│   │   │   ├── Navegacion.css
│   │   │   ├── Nosotros.css
│   │   │   ├── PanelMenu.css
│   │   │   ├── Platos.css
│   │   │   └── Reservaciones.css
│   │   ├── AgregarMesa.jsx
│   │   ├── AgregarPlato.jsx
│   │   ├── ConfirmarReserva.jsx
│   │   ├── Contacto.jsx
│   │   ├── Footer.jsx
│   │   ├── IngresarTarjeta.jsx
│   │   ├── Inicio.jsx
│   │   ├── Login.jsx
│   │   ├── ModuloHorarios.jsx
│   │   ├── ModuloMesas.jsx
│   │   ├── ModuloPlatos.jsx
│   │   ├── ModuloReporte.jsx
│   │   ├── ModuloReservas.jsx
│   │   ├── ModuloResumen.jsx
│   │   ├── Navegacion.jsx
│   │   ├── Nosotros.jsx
│   │   ├── PagoConfirmado.jsx
│   │   ├── PanelMenu.jsx
│   │   ├── Platos.jsx
│   │   └── Reservaciones.jsx
│   ├── App.js                      # Configuración de rutas principales
│   └── index.js                    # Punto de entrada de la aplicación
├── package.json
└── README.md
```

---

## Instalación y Ejecución Local

Sigue estos pasos para clonar y ejecutar el proyecto en tu entorno local:

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd la_fortuna_interfaces
```

### 2. Instalar las dependencias

Asegúrate de tener instalado [Node.js](https://nodejs.org/) y ejecuta:

```bash
npm install
```

### 3. Iniciar el servidor de desarrollo

```bash
npm start
```

La aplicación se abrirá automáticamente en tu navegador en:
- **Vista Cliente**: [http://localhost:3000](http://localhost:3000)
- **Login Administrativo**: [http://localhost:3000/login](http://localhost:3000/login)
- **Panel Administrativo**: [http://localhost:3000/resumen](http://localhost:3000/resumen)


# EF-La-Fortuna
