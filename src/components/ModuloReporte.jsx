import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloReporte() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">ACTIVIDAD</span>
        <h1 className="fs-2 fw-bold text-dark mb-1">Reportes</h1>
        <p className="modulo-subtitle mb-4">
          Resumen general del restaurante.
        </p>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3 mb-4">
          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-2">Reservas registradas</span>
              <p className="fs-3 fw-bold text-dark mb-0">6</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-2">Confirmadas</span>
              <p className="fs-3 fw-bold text-dark mb-0">5</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-2">Canceladas</span>
              <p className="fs-3 fw-bold text-dark mb-0">1</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-2">Total de comensales</span>
              <p className="fs-3 fw-bold text-dark mb-0">18</p>
            </div>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <div className="modulo-card p-4 h-100">
              <h2 className="fs-6 fw-bold text-dark mb-3">Reservas por día</h2>
              <table className="modulo-table w-100">
                <tbody>
                  <tr>
                    <td>Miércoles</td>
                    <td className="text-end fw-bold text-dark">2 reservas</td>
                  </tr>
                  <tr>
                    <td>Jueves</td>
                    <td className="text-end fw-bold text-dark">1 reserva</td>
                  </tr>
                  <tr>
                    <td>Viernes</td>
                    <td className="text-end fw-bold text-dark">1 reserva</td>
                  </tr>
                  <tr>
                    <td>Sábado</td>
                    <td className="text-end fw-bold text-dark">1 reserva</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="modulo-card p-4 h-100">
              <h2 className="fs-6 fw-bold text-dark mb-3">Ocupación de mesas</h2>
              <table className="modulo-table w-100">
                <tbody>
                  <tr>
                    <td>Zona Salón (Mesas 1, 2 y 5)</td>
                    <td className="text-end fw-bold text-dark">3 reservas</td>
                  </tr>
                  <tr>
                    <td>Zona Terraza (Mesas 3, 4 y 6)</td>
                    <td className="text-end fw-bold text-dark">3 reservas</td>
                  </tr>
                  <tr>
                    <td>Mesa más reservada</td>
                    <td className="text-end fw-bold text-dark">Mesa 2 (Salón)</td>
                  </tr>
                  <tr>
                    <td>Promedio por mesa</td>
                    <td className="text-end fw-bold text-dark">4 personas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="modulo-card p-4 h-100">
              <h2 className="fs-6 fw-bold text-dark mb-3">Platos más vendidos</h2>
              <table className="modulo-table w-100">
                <tbody>
                  <tr>
                    <td>Ceviche (Mar)</td>
                    <td className="text-end fw-bold text-dark">14 platos</td>
                  </tr>
                  <tr>
                    <td>Juane (Selva)</td>
                    <td className="text-end fw-bold text-dark">11 platos</td>
                  </tr>
                  <tr>
                    <td>Pachamanca (Tradición)</td>
                    <td className="text-end fw-bold text-dark">9 platos</td>
                  </tr>
                  <tr>
                    <td>Tacacho con cecina (Selva)</td>
                    <td className="text-end fw-bold text-dark">8 platos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="modulo-card p-4 h-100">
              <h2 className="fs-6 fw-bold text-dark mb-3">Horarios más solicitados</h2>
              <table className="modulo-table w-100">
                <tbody>
                  <tr>
                    <td>Turno Almuerzo (12:00 - 16:00)</td>
                    <td className="text-end fw-bold text-dark">3 reservas</td>
                  </tr>
                  <tr>
                    <td>Turno Cena (18:00 - 22:00)</td>
                    <td className="text-end fw-bold text-dark">3 reservas</td>
                  </tr>
                  <tr>
                    <td>Hora pico en almuerzo</td>
                    <td className="text-end fw-bold text-dark">13:30</td>
                  </tr>
                  <tr>
                    <td>Hora pico en cena</td>
                    <td className="text-end fw-bold text-dark">20:30</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
