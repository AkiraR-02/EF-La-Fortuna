import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Reservaciones.css";

export default function Reservaciones() {
  return (
    <div>
      <Navegacion />

      <div className="reservaciones-wrapper bg-black text-white">
        <div className="container">
          <div className="row gy-4 align-items-start">
            <div className="col-12 col-lg-5 pt-lg-2">
              <span className="reserva-eyebrow d-block fw-semibold text-uppercase mb-2">LA FORTUNA - LIMA</span>
              <h1 className="reserva-main-title text-uppercase mb-3">
                RESERVA<br />
                TU MESA
              </h1>
              <p className="reserva-subtitle">
                Elige dia, hora y tamaño de grupo, Revisaremos la
                disponibilidad antes de preparar tu solicitud
              </p>
            </div>

            <div className="col-12 col-lg-7">
              <div className="reserva-form-card rounded-3 p-4">
                <h2 className="reserva-form-title fw-bold mb-3">Datos del titular</h2>

                <form>
                  <div className="mb-3">
                    <label className="reserva-label d-block mb-1">Nombre y Apellido*</label>
                    <input type="text" className="reserva-input w-100 bg-white rounded-2 px-3" />
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Teléfono / WhatsApp*</label>
                      <input type="text" className="reserva-input w-100 bg-white rounded-2 px-3" />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Correo Electrónico*</label>
                      <input type="email" className="reserva-input w-100 bg-white rounded-2 px-3" />
                    </div>
                  </div>

                  <hr className="reserva-form-divider my-3" />

                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Fecha de reserva*</label>
                      <select className="form-select reserva-input w-100 bg-white rounded-2 py-1 ps-3">
                        <option>4 nov. 2026</option>
                        <option>5 nov. 2026</option>
                        <option>6 nov. 2026</option>
                        <option>7 nov. 2026</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Número de personas*</label>
                      <select className="form-select reserva-input w-100 bg-white rounded-2 py-1 ps-3">
                        <option>2 personas</option>
                        <option>4 personas</option>
                        <option>6 personas</option>
                        <option>8 personas</option>
                      </select>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Hora / Turno*</label>
                      <select className="form-select reserva-input w-100 bg-white rounded-2 py-1 ps-3">
                        <option>12:00</option>
                        <option>14:00</option>
                        <option>16:00</option>
                        <option>18:00</option>
                        <option>20:00</option>
                      </select>
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Ambiente o Zona*</label>
                      <select className="form-select reserva-input w-100 bg-white rounded-2 py-1 ps-3">
                        <option>Mesa 1 - Salón</option>
                        <option>Mesa 2 - Salón</option>
                        <option>Mesa 3 - Terraza</option>
                        <option>Mesa 4 - Terraza</option>
                      </select>
                    </div>
                  </div>

                  <hr className="reserva-form-divider my-3" />

                  <div>
                    <label className="reserva-label d-block mb-1">
                      Notas adicionales (opcional)
                    </label>
                    <textarea rows="3" className="reserva-textarea w-100 bg-white rounded-2 px-3 py-2"></textarea>
                  </div>

                  <Link to="/confirmar-reserva" className="reserva-submit-btn d-block w-100 bg-black text-white fw-bold text-uppercase text-center text-decoration-none rounded-pill py-2 mt-3">
                    CONFIRMAR RESERVA
                  </Link>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
