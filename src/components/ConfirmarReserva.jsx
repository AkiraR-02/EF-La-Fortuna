import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Reservaciones from "./Reservaciones";
import "./css/ModalesReserva.css";

export default function ConfirmarReserva() {
  return (
    <div>
      <Reservaciones />

      <div className="modal-reserva-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-reserva-card w-100 rounded-4 p-4 text-white">
          <span className="modal-reserva-eyebrow d-block fw-semibold text-uppercase mb-1">REVISA LOS DATOS</span>
          <h2 className="modal-reserva-title fw-semibold mb-4">Confirmar reserva</h2>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Nombre</span>
            <span className="modal-info-value">Luciel</span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Fecha y hora</span>
            <span className="modal-info-value">21 de octubre de 2026 - 16:00</span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Personas</span>
            <span className="modal-info-value">4</span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Mesa</span>
            <span className="modal-info-value">Mesa 2 - Salón</span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-4 pb-1 mb-4">
            <span className="modal-info-label">Total a pagar</span>
            <span className="modal-total-value fw-bold">S/.40.00</span>
          </div>

          <div className="d-flex align-items-center justify-content-end gap-2 mt-4">
            <Link to="/reservaciones" className="btn-modal-cancelar d-inline-block rounded-pill text-white text-decoration-none fw-semibold px-3 py-1">
              Cancelar
            </Link>
            <Link to="/ingresar-tarjeta" className="btn-modal-primary d-inline-block rounded-pill bg-white text-dark text-decoration-none fw-bold px-4 py-1">
              Continuar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
