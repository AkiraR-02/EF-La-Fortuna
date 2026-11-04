import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloReporte() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">ACTIVIDAD</span>
        <h1 className="modulo-title mb-2">Reportes</h1>
        <p className="modulo-subtitle mb-4">
          Resumen de reservas y ocupación a partir de los datos guardados aquí.
        </p>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3 mb-3">
          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Reservas registradas</span>
              <p className="fs-4 fw-bold text-white mb-0">6</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Confirmadas</span>
              <p className="fs-4 fw-bold text-white mb-0">5</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Canceladas</span>
              <p className="fs-4 fw-bold text-white mb-0">1</p>
            </div>
          </div>

          <div className="col">
            <div className="modulo-card p-3 h-100">
              <span className="modulo-label d-block mb-3">Comensales confirmados</span>
              <p className="fs-4 fw-bold text-white mb-0">18</p>
            </div>
          </div>
        </div>

        <div className="modulo-card p-4">
          <h2 className="modulo-section-title mb-3">Reservas por día · últimos 7 días</h2>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">lun</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden"></div>
            <span className="fw-bold text-white text-end small">0</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">mar</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden">
              <div className="reporte-bar-fill w-50 h-100 rounded-pill"></div>
            </div>
            <span className="fw-bold text-white text-end small">1</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">mié</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden">
              <div className="reporte-bar-fill w-100 h-100 rounded-pill"></div>
            </div>
            <span className="fw-bold text-white text-end small">2</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">jue</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden">
              <div className="reporte-bar-fill w-50 h-100 rounded-pill"></div>
            </div>
            <span className="fw-bold text-white text-end small">1</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">vie</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden">
              <div className="reporte-bar-fill w-50 h-100 rounded-pill"></div>
            </div>
            <span className="fw-bold text-white text-end small">1</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-2">
            <span className="modulo-text-muted">sáb</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden">
              <div className="reporte-bar-fill w-50 h-100 rounded-pill"></div>
            </div>
            <span className="fw-bold text-white text-end small">1</span>
          </div>

          <div className="reporte-bar-row align-items-center mb-1">
            <span className="modulo-text-muted">dom</span>
            <div className="reporte-bar-track rounded-pill overflow-hidden"></div>
            <span className="fw-bold text-white text-end small">0</span>
          </div>

          <p className="modulo-text-muted mt-2 mb-0">
            Este panel no calcula ingresos: los pagos del sitio son simulaciones
            y no representan cobros reales.
          </p>
        </div>
      </main>
    </div>
  );
}
