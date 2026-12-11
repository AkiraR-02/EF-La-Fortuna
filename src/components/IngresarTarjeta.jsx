import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import Reservaciones from "./Reservaciones";
import "./css/ModalesReserva.css";

export default function IngresarTarjeta() {
  const location = useLocation();
  const navigate = useNavigate();
  const reserva = location.state;
  const [isLoading, setIsLoading] = useState(false);

  const handlePagar = async (e) => {
    e.preventDefault();

    if (!reserva) {
      Swal.fire("Error", "No hay datos de reserva para registrar.", "error");
      navigate("/reservaciones");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost/idatrestaurant2025/public/api/savereservas",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombrecliente: reserva.nombrecliente,
            telefono: reserva.telefono,
            correo: reserva.correo,
            mesa: reserva.mesa,
            fechareserva: reserva.fechareserva,
            horainicio: reserva.horainicio,
            cantidadpersonas: reserva.cantidadpersonas,
            motivo: reserva.motivo || "",
            tipopago: "Tarjeta",
            monto: reserva.monto,
          }),
        }
      );

      const result = await response.json();

      if (response.ok) {
        navigate("/pago-confirmado");
      } else {
        Swal.fire(
          "Error",
          result.message || "No se pudo registrar la reserva",
          "error"
        );
      }
    } catch (error) {
      Swal.fire("Error", "No se pudo conectar con el servidor", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Reservaciones />

      <div className="modal-reserva-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-reserva-card w-100 rounded-4 p-4">
          <span className="modal-reserva-eyebrow d-block fw-semibold text-uppercase mb-1">PAGO</span>
          <h2 className="modal-reserva-title fw-semibold mb-4">Ingresar tarjeta</h2>

          <form onSubmit={handlePagar}>
            <div className="mb-2">
              <label className="modal-field-label d-block mb-1">Nombre en la tarjeta</label>
              <input type="text" className="modal-field-input w-100 rounded-1 px-2" required />
            </div>

            <div className="mb-2">
              <label className="modal-field-label d-block mb-1">Número de tarjeta</label>
              <input type="text" className="modal-field-input w-100 rounded-1 px-2" required />
            </div>

            <div className="row g-2">
              <div className="col-6">
                <div className="mb-2">
                  <label className="modal-field-label d-block mb-1">Vencimiento</label>
                  <input type="text" className="modal-field-input w-100 rounded-1 px-2" placeholder="MM/AA" required />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-2">
                  <label className="modal-field-label d-block mb-1">CVC</label>
                  <input type="text" className="modal-field-input w-100 rounded-1 px-2" required />
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-end gap-2 mt-4">
              <Link to="/reservaciones" className="btn-modal-cancelar d-inline-block rounded-pill text-decoration-none fw-semibold px-3 py-1">
                Cancelar
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-modal-primary border-0 d-inline-block rounded-pill text-dark fw-bold px-4 py-1"
              >
                {isLoading ? "Procesando..." : "Pagar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
