import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Inicio from "./components/Inicio";
import Nosotros from "./components/Nosotros";
import Platos from "./components/Platos";
import Contacto from "./components/Contacto";
import Reservaciones from "./components/Reservaciones";
import ConfirmarReserva from "./components/ConfirmarReserva";
import IngresarTarjeta from "./components/IngresarTarjeta";
import PagoConfirmado from "./components/PagoConfirmado";
import Login from "./components/Login";
import ModuloResumen from "./components/ModuloResumen";
import ModuloReservas from "./components/ModuloReservas";
import ModuloMesas from "./components/ModuloMesas";
import ModuloPlatos from "./components/ModuloPlatos";
import ModuloHorarios from "./components/ModuloHorarios";
import ModuloReporte from "./components/ModuloReporte";
import AgregarMesa from "./components/AgregarMesa";
import AgregarPlato from "./components/AgregarPlato";
import EditarPlato from "./components/EditarPlato";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/platos" element={<Platos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/reservaciones" element={<Reservaciones />} />
        <Route path="/confirmar-reserva" element={<ConfirmarReserva />} />
        <Route path="/ingresar-tarjeta" element={<IngresarTarjeta />} />
        <Route path="/pago-confirmado" element={<PagoConfirmado />} />
        <Route path="/login" element={<Login />} />
        <Route path="/resumen" element={<ModuloResumen />} />
        <Route path="/modulo-reservas" element={<ModuloReservas />} />
        <Route path="/modulo-mesas" element={<ModuloMesas />} />
        <Route path="/modulo-platos" element={<ModuloPlatos />} />
        <Route path="/modulo-horarios" element={<ModuloHorarios />} />
        <Route path="/modulo-reporte" element={<ModuloReporte />} />
        <Route path="/agregar-mesa" element={<AgregarMesa />} />
        <Route path="/agregar-plato" element={<AgregarPlato />} />
        <Route path="/editarplato/:id" element={<EditarPlato />} />
      </Routes>
    </Router>
  );
}

export default App;
