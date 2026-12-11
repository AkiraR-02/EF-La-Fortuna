import { Link, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Reservaciones from "./Reservaciones";
import "./css/ModalesReserva.css";

export default function ConfirmarReserva() {
  const location = useLocation();
  const navigate = useNavigate();
  const reserva = location.state;

  const handleContinuar = () => {
    navigate("/ingresar-tarjeta", { state: reserva });
  };

  return (
    <div>
      <Reservaciones />

      <div className="modal-reserva-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-reserva-card w-100 rounded-4 p-4">
          <span className="modal-reserva-eyebrow d-block fw-semibold text-uppercase mb-1">REVISA LOS DATOS</span>
          <h2 className="modal-reserva-title fw-semibold mb-4">Confirmar reserva</h2>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Nombre</span>
            <span className="modal-info-value">
              {reserva?.nombrecliente || "—"}
            </span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Fecha y hora</span>
            <span className="modal-info-value">
              {reserva ? `${reserva.fechareserva} - ${reserva.horainicio}` : "—"}
            </span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Personas</span>
            <span className="modal-info-value">
              {reserva?.cantidadpersonas || "—"}
            </span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-2 pb-1 mb-2">
            <span className="modal-info-label">Mesa</span>
            <span className="modal-info-value">
              {reserva?.mesaTexto || "—"}
            </span>
          </div>

          <div className="modal-info-row d-flex align-items-center justify-content-between pt-4 pb-1 mb-4">
            <span className="modal-info-label">Total a pagar</span>
            <span className="modal-total-value fw-bold">
              S/ {Number(reserva?.monto || 0).toFixed(2)}
            </span>
          </div>

          <div className="d-flex align-items-center justify-content-end gap-2 mt-4">
            <Link to="/reservaciones" className="btn-modal-cancelar d-inline-block rounded-pill text-decoration-none fw-semibold px-3 py-1">
              Cancelar
            </Link>
            <button
              type="button"
              onClick={handleContinuar}
              disabled={!reserva}
              className="btn-modal-primary border-0 d-inline-block rounded-pill text-dark fw-bold px-4 py-1"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
