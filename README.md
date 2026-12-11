# Restaurante La Fortuna — Aplicación Web

Proyecto académico de desarrollo de interfaces y conexión con API REST para el restaurante de comida peruana **La Fortuna**. Incluye el portal orientado al cliente (inicio, historia, carta dinámica de platos, contacto con mapa en Miraflores y flujo completo de reservaciones con disponibilidad en tiempo real) y el panel administrativo de gestión (resumen, reservas, mesas, platos, horarios y reportes).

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
- **De La Cruz Bernaldo, Rosalinda Ermelinda** 
- **Vega Mateo, Madeley Betsy**

---

## Tecnologías Utilizadas

- **React 19** (`create-react-app`)
- **React Router DOM v7** (navegación entre vistas y modales mediante rutas y paso de estado)
- **Bootstrap 5.3** (sistema de grillas, utilidades responsivas, espaciado y tipografía)
- **SweetAlert2** (alertas y confirmaciones interactivas en acciones CRUD)
- **CSS3** (hojas de estilo modulares personalizadas)
- **HTML5 Semántico**
- **Backend API REST**: Laravel + MySQL (XAMPP en `http://localhost/idatrestaurant2025/public/api`)

---

## Paleta de Colores

| Elemento | Color | Código Hex |
| :--- | :--- | :--- |
| **Navbar, Sidebar y Footer** | Ciruela / Malva | `#916479` |
| **Fondo Principal** | Crema cálido | `#FFF6EC` |
| **Botones Principales** | Dorado arena | `#EFD39A` |

---

## Mapa de Rutas del Proyecto

Todas las rutas configuradas en `src/App.js`:

### 1. Portal del Cliente (Público)

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` o `/inicio` | `Inicio.jsx` | Página principal con banner hero, selección destacada del menú y llamada a la acción. |
| `/nosotros` | `Nosotros.jsx` | Historia del restaurante, propuesta gastronómica y sección de invitación. |
| `/platos` | `Platos.jsx` | Carta conectada a la API (`/api/listarplatos`): muestra solo platos activos (*En carta*) con buscador y filtro por categorías. |
| `/contacto` | `Contacto.jsx` | Mapa embebido de Google Maps en Miraflores, dirección, canales de atención, horario y preguntas frecuentes. |
| `/reservaciones` | `Reservaciones.jsx` | Formulario conectado a la API: bloquea fechas pasadas, carga capacidades únicas desde `mesa`, ofrece 4 turnos diarios por mesa y filtra mesas activas marcando como no seleccionables las ya reservadas. |

### 2. Modales del Flujo de Reserva (Cliente)

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/confirmar-reserva` | `ConfirmarReserva.jsx` | Modal de revisión con los datos reales ingresados por el cliente y el monto calculado (`S/ 10.00` por persona). |
| `/ingresar-tarjeta` | `IngresarTarjeta.jsx` | Modal de pago simulado que registra la reserva en MySQL mediante `POST /api/savereservas`. |
| `/pago-confirmado` | `PagoConfirmado.jsx` | Modal de confirmación exitosa de la reserva y pago. |

### 3. Panel Administrativo

> **Nota:** Para acceder directamente al panel administrativo desde el navegador, dirigirse a `/login` o `/resumen`.

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/login` | `Login.jsx` | Pantalla de inicio de sesión para administradores (el botón *Ingresar* redirige a `/resumen`). |
| `/resumen` | `ModuloResumen.jsx` | Dashboard general con indicadores clave y tabla de próximas reservas. |
| `/modulo-reservas` | `ModuloReservas.jsx` | Gestión de reservas reales (`GET /api/listareservas`) con filtros en tiempo real (buscar por nombre/teléfono/correo, estado, rango de fechas, personas, mesa y tipo de pago), columna de notas y cancelación (`PUT /api/reservas/{id}`). |
| `/modulo-mesas` | `ModuloMesas.jsx` | CRUD de mesas (`GET /api/mesas`) mostrando nombre, capacidad, zona, estado (*Activa* / *Oculta*) y acciones funcionales (*Ocultar / Mostrar* y *Eliminar*). |
| `/agregar-mesa` | `AgregarMesa.jsx` | Modal conectado a `POST /api/savemesas` para registrar nuevas mesas (*Nombre o número*, *Capacidad* y *Zona*). |
| `/modulo-platos` | `ModuloPlatos.jsx` | CRUD completo de platos (`GET /api/listarplatos`) con imagen, nombre, categoría, precio, estado (*En carta* / *Oculto*) y acciones (*Ocultar / Mostrar*, *Editar* y *Eliminar*). |
| `/agregar-plato` | `AgregarPlato.jsx` | Modal conectado a `POST /api/saveplatos` para registrar nuevos platos en la carta con imagen por defecto (`/img/platodefault.png`). |
| `/editarplato/:id` | `EditarPlato.jsx` | Modal conectado a `GET` y `PUT /api/platos/{id}` para actualizar nombre, categoría, precio y estado de un plato existente. |
| `/modulo-horarios` | `ModuloHorarios.jsx` | Configuración de días de atención, tiempo fijo de reserva, reservas por mesa y horarios. |
| `/modulo-reporte` | `ModuloReporte.jsx` | Panel simplificado con indicadores generales y 4 tarjetas de reportes (reservas por día, ocupación de mesas, platos más vendidos y horarios más solicitados). |

---

## Endpoints de la API (Laravel)

Base URL: `http://localhost/idatrestaurant2025/public/api`

| Módulo | Método | Endpoint | Acción |
| :--- | :--- | :--- | :--- |
| **Platos** | `GET` | `/listarplatos` | Listar todos los platos |
| **Platos** | `POST` | `/saveplatos` | Registrar un nuevo plato |
| **Platos** | `GET` | `/platos/{id}` | Obtener un plato por ID |
| **Platos** | `PUT` | `/platos/{id}` | Actualizar plato o cambiar `estadoplato` |
| **Platos** | `DELETE` | `/platos/{id}` | Eliminar plato |
| **Mesas** | `GET` | `/mesas` | Listar todas las mesas |
| **Mesas** | `POST` | `/savemesas` | Registrar una nueva mesa |
| **Mesas** | `PUT` | `/mesas/{id}` | Actualizar mesa o cambiar `estadogeneral` |
| **Mesas** | `DELETE` | `/mesas/{id}` | Eliminar mesa |
| **Reservas** | `GET` | `/listareservas` | Listar reservas con `JOIN` a `mesa` |
| **Reservas** | `POST` | `/savereservas` | Registrar una nueva reserva |
| **Reservas** | `PUT` | `/reservas/{id}` | Cambiar estado de reserva (`estadoreserva`) |
| **Reservas** | `DELETE` | `/reservas/{id}` | Eliminar reserva |

---

## Estructura del Proyecto

```text
EF-La-Fortuna/
├── backend/                        # API REST en Laravel
│   ├── app/Http/Controllers/       # PlatoController, MesaController, ReservaController
│   ├── app/Models/                 # Plato, Mesa, Reserva
│   ├── database/
│   │   └── idatrestaurant.sql      # Script SQL completo de la base de datos MySQL
│   └── routes/api.php              # Endpoints de la API
├── public/
│   ├── img/                        # Imágenes en alta resolución de platos, banners y platodefault.png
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
│   │   ├── EditarPlato.jsx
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

### 1. Clonar el repositorio

```bash
git clone https://github.com/AkiraR-02/EF-La-Fortuna.git
cd EF-La-Fortuna
```

### 2. Instalar las dependencias del Frontend (React)

Asegúrate de tener instalado [Node.js](https://nodejs.org/) y ejecuta:

```bash
npm install
```

### 3. Configurar Base de Datos y Backend (XAMPP / Laravel)

1. Inicia **Apache** y **MySQL** en XAMPP.
2. En **phpMyAdmin**, crea la base de datos e importa el archivo `backend/database/idatrestaurant.sql`.
3. Copia la carpeta `backend/` a `C:\xampp\htdocs\idatrestaurant2025`, crea el archivo `.env` a partir de `.env.example` con los datos de tu BD y ejecuta `composer install` dentro de esa carpeta.
4. Verifica que la API responda en:

```text
http://localhost/idatrestaurant2025/public/api/test
```

### 4. Iniciar el servidor de desarrollo

```bash
npm start
```

La aplicación se abrirá en tu navegador en:
- **Vista Cliente**: [http://localhost:3000](http://localhost:3000)
- **Login Administrativo**: [http://localhost:3000/login](http://localhost:3000/login)
- **Panel Administrativo**: [http://localhost:3000/resumen](http://localhost:3000/resumen)
