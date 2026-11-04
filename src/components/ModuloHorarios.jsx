import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloHorarios() {
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">ATENCIÓN</span>
        <h1 className="modulo-title mb-2">Horarios</h1>
        <p className="modulo-subtitle mb-4">
          Activa o desactiva cada día. El cierre se calcula con duración de
          reserva × reservas por mesa.
        </p>

        <div className="modulo-card p-4">
          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Lunes</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Martes</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Miércoles</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Jueves</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Viernes</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" defaultChecked />
                <span className="fw-bold text-white">Sábado</span>
              </div>
              <span className="modulo-text-muted d-block">Activo</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <div className="horario-day-row align-items-center py-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <input type="checkbox" className="horario-checkbox" />
                <span className="fw-bold text-white">Domingo</span>
              </div>
              <span className="modulo-text-muted d-block">Desactivado</span>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Tiempo fijo (min)</label>
              <input type="text" className="modulo-input w-100" defaultValue="120" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Reservas por mesa</label>
              <input type="text" className="modulo-input w-100" defaultValue="5" />
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Hora de apertura</label>
              <div className="position-relative">
                <input type="text" className="modulo-input w-100 pe-4" defaultValue="12:00" />
                <svg viewBox="0 0 24 24" className="modulo-input-icon" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>

            <div>
              <label className="modulo-label d-block mb-1">Cierre automático</label>
              <input type="text" className="modulo-input modulo-input-cierre w-100" defaultValue="22:00" readOnly />
            </div>
          </div>

          <button type="button" className="btn-modulo-gold mt-3 px-4 py-2 fw-bold">
            Guardar horarios
          </button>
        </div>
      </main>
    </div>
  );
}
