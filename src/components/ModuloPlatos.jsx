import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloPlatos() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">CARTA</span>
            <h1 className="modulo-title mb-0">Platos</h1>
          </div>

          <Link to="/agregar-plato" className="btn-modulo-gold text-decoration-none">
            + Agregar plato
          </Link>
        </div>

        <div className="modulo-card p-4">
          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">PLATO</th>
                  <th className="fw-bold text-uppercase">CATEGORÍA</th>
                  <th className="fw-bold text-uppercase">PRECIO</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/juanes.png" alt="Juane" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Juane</span>
                    </div>
                  </td>
                  <td className="align-middle">Selva</td>
                  <td className="align-middle">S/ 28.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/ceviche.png" alt="Ceviche" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Ceviche</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 32.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/trucha.png" alt="Trucha frita" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Trucha frita</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 35.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/tacacho.png" alt="Tacacho con cecina" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Tacacho con cecina</span>
                    </div>
                  </td>
                  <td className="align-middle">Selva</td>
                  <td className="align-middle">S/ 34.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/leche-tigre.png" alt="Leche de tigre" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Leche de tigre</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 20.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">Ocultar</button>
                      <button type="button" className="btn-modulo-outline">Eliminar</button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img src="/img/pachamanca.png" alt="Pachamanca" className="modulo-thumb rounded" />
                      <span className="fw-bold text-white">Pachamanca</span>
                    </div>
                  </td>
                  <td className="align-middle">Tradición</td>
                  <td className="align-middle">S/ 42.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">En carta</span>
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
