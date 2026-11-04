import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloMesas() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">DISTRIBUCIÓN</span>
            <h1 className="modulo-title mb-0">Mesas</h1>
          </div>

          <Link to="/agregar-mesa" className="btn-modulo-gold text-decoration-none">
            + Agregar mesa
          </Link>
        </div>

        <div className="modulo-card p-4">
          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">MESA</th>
                  <th className="fw-bold text-uppercase">CAPACIDAD</th>
                  <th className="fw-bold text-uppercase">ZONA</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 1</td>
                  <td className="align-middle">2 personas</td>
                  <td className="align-middle">Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 2</td>
                  <td className="align-middle">4 personas</td>
                  <td className="align-middle">Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 3</td>
                  <td className="align-middle">4 personas</td>
                  <td className="align-middle">Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 4</td>
                  <td className="align-middle">6 personas</td>
                  <td className="align-middle">Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 5</td>
                  <td className="align-middle">2 personas</td>
                  <td className="align-middle">Salón</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle fw-bold text-white">Mesa 6</td>
                  <td className="align-middle">8 personas</td>
                  <td className="align-middle">Terraza</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">Activa</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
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
