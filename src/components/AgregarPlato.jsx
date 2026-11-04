import React from 'react';
import { Link } from 'react-router-dom';
import ModuloPlatos from './ModuloPlatos';
import './css/Modulos.css';

function AgregarPlato() {
  return (
    <div>
      <ModuloPlatos />

      <div className="modal-admin-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-admin-card w-100 rounded-3 p-4">
          <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">CARTA</span>
          <h2 className="modal-admin-title mb-3">Agregar plato</h2>

          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="modulo-label d-block mb-1">Nombre</label>
              <input type="text" className="modulo-input w-100" />
            </div>
            <div className="col-12 col-sm-6">
              <label className="modulo-label d-block mb-1">Categoría</label>
              <select className="modulo-input w-100">
                <option>Selva</option>
                <option>Mar</option>
                <option>Tradición</option>
                <option>Sierra</option>
              </select>
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="modulo-label d-block mb-1">Precio (S/)</label>
              <input type="text" className="modulo-input w-100" />
            </div>
          </div>

          <div className="mb-3">
            <label className="modulo-label d-block mb-1">Descripción</label>
            <textarea rows="3" className="modulo-textarea w-100"></textarea>
          </div>

          <div className="mb-4">
            <label className="modulo-label d-block mb-1">Imagen</label>
            <div className="upload-dropzone d-flex flex-column align-items-center justify-content-center text-center p-4 w-100">
              <div className="upload-icon-circle rounded-circle d-flex align-items-center justify-content-center mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <span className="fw-bold small text-light mb-1">Cargar imagen</span>
              <span className="modulo-text-muted">Arrastra tu archivo aquí o haz clic para seleccionarlo</span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link to="/modulo-platos" className="btn-modulo-gold text-decoration-none">
              Guardar plato
            </Link>
            <Link to="/modulo-platos" className="btn-modulo-outline text-decoration-none px-3 py-2">
              Cancelar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgregarPlato;

