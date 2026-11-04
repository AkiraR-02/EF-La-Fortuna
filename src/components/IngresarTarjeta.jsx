import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Reservaciones from "./Reservaciones";
import "./css/ModalesReserva.css";

export default function IngresarTarjeta() {
  return (
    <div>
      <Reservaciones />

      <div className="modal-reserva-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-reserva-card w-100 rounded-4 p-4 text-white">
          <span className="modal-reserva-eyebrow d-block fw-semibold text-uppercase mb-1">PAGO</span>
          <h2 className="modal-reserva-title fw-semibold mb-4">Ingresar tarjeta</h2>

          <form>
            <div className="mb-2">
              <label className="modal-field-label d-block mb-1">Nombre en la tarjeta</label>
              <input type="text" className="modal-field-input w-100 border-0 rounded-1 px-2" />
            </div>

            <div className="mb-2">
              <label className="modal-field-label d-block mb-1">Número de tarjeta</label>
              <input type="text" className="modal-field-input w-100 border-0 rounded-1 px-2" />
            </div>

            <div className="row g-2">
              <div className="col-6">
                <div className="mb-2">
                  <label className="modal-field-label d-block mb-1">Vencimiento</label>
                  <input type="text" className="modal-field-input w-100 border-0 rounded-1 px-2" />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-2">
                  <label className="modal-field-label d-block mb-1">CVC</label>
                  <input type="text" className="modal-field-input w-100 border-0 rounded-1 px-2" />
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-end gap-2 mt-4">
              <Link to="/reservaciones" className="btn-modal-cancelar d-inline-block rounded-pill text-white text-decoration-none fw-semibold px-3 py-1">
                Cancelar
              </Link>
              <Link to="/pago-confirmado" className="btn-modal-primary d-inline-block rounded-pill bg-white text-dark text-decoration-none fw-bold px-4 py-1">
                Pagar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
