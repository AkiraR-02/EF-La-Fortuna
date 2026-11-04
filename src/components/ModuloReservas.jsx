import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloReservas() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">AGENDA</span>
        <h1 className="modulo-title mb-2">Reservas</h1>
        <p className="modulo-subtitle mb-4">
          Consulta y administra las solicitudes registradas en este navegador.
        </p>

        <div className="modulo-card p-4">
          <div className="row g-3 mb-3">
            <div className="col-12 col-lg-6">
              <label className="modulo-label d-block mb-1">Buscar</label>
              <input
                type="text"
                className="modulo-input w-100"
                placeholder="Nombre o teléfono"
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Estado</label>
              <select className="modulo-input w-100">
                <option>Todas</option>
                <option>Confirmada</option>
                <option>Cancelada</option>
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Desde</label>
              <div className="position-relative">
                <input
                  type="text"
                  className="modulo-input w-100 pe-4"
                  defaultValue="dd/mm/aaaa"
                />
                <svg
                  viewBox="0 0 24 24"
                  className="modulo-input-icon"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Hasta</label>
              <div className="position-relative">
                <input
                  type="text"
                  className="modulo-input w-100 pe-4"
                  defaultValue="dd/mm/aaaa"
                />
                <svg
                  viewBox="0 0 24 24"
                  className="modulo-input-icon"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Personas</label>
              <select className="modulo-input w-100">
                <option>Cualquiera</option>
                <option>2 personas</option>
                <option>4 personas</option>
                <option>6 personas</option>
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Mesa</label>
              <select className="modulo-input w-100">
                <option>Todas las mesas</option>
                <option>Mesa 1</option>
                <option>Mesa 2</option>
                <option>Mesa 3</option>
                <option>Mesa 4</option>
                <option>Mesa 5</option>
                <option>Mesa 6</option>
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Pago</label>
              <select className="modulo-input w-100">
                <option>Todos</option>
                <option>Pagado</option>
                <option>Pendiente</option>
              </select>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-md-6 col-lg-3">
              <button type="button" className="btn-modulo-outline w-100 py-2">
                Limpiar filtros
              </button>
            </div>
          </div>

          <p className="modulo-text-muted mt-3 mb-3">
            6 reservas · sin filtros adicionales
          </p>

          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">CLIENTE</th>
                  <th className="fw-bold text-uppercase">FECHA Y HORA</th>
                  <th className="fw-bold text-uppercase">PERSONAS</th>
                  <th className="fw-bold text-uppercase">MESA</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                  <th></th>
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
                  <td className="align-middle fw-bold text-white">Mesa 2 · Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado (S/ 40.00)</span>
                  </td>
                  <td className="align-middle">
                    <button type="button" className="btn-modulo-outline">Cancelar</button>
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
                  <td className="align-middle fw-bold text-white">Mesa 1 · Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado (S/ 20.00)</span>
                  </td>
                  <td className="align-middle">
                    <button type="button" className="btn-modulo-outline">Cancelar</button>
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
                  <td className="align-middle fw-bold text-white">Mesa 3 · Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado (S/ 40.00)</span>
                  </td>
                  <td className="align-middle">
                    <button type="button" className="btn-modulo-outline">Cancelar</button>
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
                  <td className="align-middle fw-bold text-white">Mesa 4 · Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado (S/ 60.00)</span>
                  </td>
                  <td className="align-middle">
                    <button type="button" className="btn-modulo-outline">Cancelar</button>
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
                  <td className="align-middle fw-bold text-white">Mesa 5 · Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Confirmada</span>
                    <span className="modulo-text-muted d-block">Pago simulado (S/ 20.00)</span>
                  </td>
                  <td className="align-middle">
                    <button type="button" className="btn-modulo-outline">Cancelar</button>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">Mateo Vargas</span>
                    <span className="modulo-text-muted d-block">+51 923 654 110</span>
                  </td>
                  <td className="align-middle">
                    <span className="d-block fw-bold text-white">3 nov. 2026</span>
                    <span className="modulo-text-muted d-block">20:00</span>
                  </td>
                  <td className="align-middle fw-bold text-white">4</td>
                  <td className="align-middle fw-bold text-white">Mesa 6 · Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-cancel d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1">Cancelada</span>
                    <span className="modulo-text-muted d-block">Sin cobro</span>
                  </td>
                  <td className="align-middle">
                    <span className="modulo-text-muted">—</span>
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
