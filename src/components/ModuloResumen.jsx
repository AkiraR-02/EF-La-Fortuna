import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloResumen() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">LA FORTUNA · ADMINISTRACIÓN</span>
        <h1 className="modulo-title mb-4">Resumen</h1>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3 mb-3">
          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Reservas próximas</span>
              <p className="fs-4 fw-bold text-white mb-0">5</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Mesas activas</span>
              <p className="fs-4 fw-bold text-white mb-0">6</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Platos disponibles</span>
              <p className="fs-4 fw-bold text-white mb-0">6</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Días abiertos</span>
              <p className="fs-4 fw-bold text-white mb-0">6</p>
            </div>
          </div>
        </div>

        <div className="modulo-card p-4">
          <h2 className="modulo-section-title mb-3">Próximas reservas</h2>

          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">CLIENTE</th>
                  <th className="fw-bold text-uppercase">FECHA Y HORA</th>
                  <th className="fw-bold text-uppercase">PERSONAS</th>
                  <th className="fw-bold text-uppercase">MESA</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Luciel Mendoza</span>
                    <span className="modulo-text-muted d-block">+51 987 451 230</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">4 nov. 2026</span>
                    <span className="modulo-text-muted d-block">13:30</span>
                  </td>
                  <td className="align-middle fw-bold text-white">4</td>
                  <td className="align-middle fw-bold text-white">Mesa 2</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado</span>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Carlos Quispe</span>
                    <span className="modulo-text-muted d-block">+51 945 812 609</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">4 nov. 2026</span>
                    <span className="modulo-text-muted d-block">19:30</span>
                  </td>
                  <td className="align-middle fw-bold text-white">2</td>
                  <td className="align-middle fw-bold text-white">Mesa 1</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado</span>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Valeria Salazar</span>
                    <span className="modulo-text-muted d-block">+51 912 334 876</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">5 nov. 2026</span>
                    <span className="modulo-text-muted d-block">14:00</span>
                  </td>
                  <td className="align-middle fw-bold text-white">4</td>
                  <td className="align-middle fw-bold text-white">Mesa 3</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado</span>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Diego Paredes</span>
                    <span className="modulo-text-muted d-block">+51 998 765 432</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">6 nov. 2026</span>
                    <span className="modulo-text-muted d-block">20:30</span>
                  </td>
                  <td className="align-middle fw-bold text-white">6</td>
                  <td className="align-middle fw-bold text-white">Mesa 4</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado</span>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Andrea Rojas</span>
                    <span className="modulo-text-muted d-block">+51 956 210 984</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">7 nov. 2026</span>
                    <span className="modulo-text-muted d-block">13:00</span>
                  </td>
                  <td className="align-middle fw-bold text-white">2</td>
                  <td className="align-middle fw-bold text-white">Mesa 5</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
