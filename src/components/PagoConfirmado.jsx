import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Reservaciones from "./Reservaciones";
import "./css/ModalesReserva.css";

export default function PagoConfirmado() {
  return (
    <div>
      <Reservaciones />

      <div className="modal-reserva-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-reserva-card w-100 rounded-4 p-4 text-white text-center">
          <span className="modal-reserva-eyebrow d-block fw-semibold text-uppercase mb-1">PAGO</span>
          <h2 className="modal-reserva-title fw-semibold mb-0">Pago confirmado</h2>

          <div className="pago-check-circle rounded-circle d-flex align-items-center justify-content-center mx-auto my-4">
            <svg viewBox="0 0 24 24">
              <polyline
                points="20 6 9 17 4 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="pago-confirmado-text mb-4">
            Tu pago se realizó correctamente.
          </p>

          <Link to="/reservaciones" className="btn-modal-primary d-block w-100 rounded-pill bg-white text-dark text-center text-decoration-none fw-bold py-2">
            Continuar
          </Link>
        </div>
      </div>
    </div>
  );
}
