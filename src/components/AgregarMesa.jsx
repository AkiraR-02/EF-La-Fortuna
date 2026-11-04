import React from 'react';
import { Link } from 'react-router-dom';
import ModuloMesas from './ModuloMesas';
import './css/Modulos.css';

function AgregarMesa() {
  return (
    <div>
      <ModuloMesas />

      <div className="modal-admin-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-admin-card w-100 rounded-3 p-4">
          <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">DISTRIBUCIÓN</span>
          <h2 className="modal-admin-title mb-3">Agregar mesa</h2>

          <div className="row g-3 mb-3">
            <div className="col-12 col-sm-6">
              <label className="modulo-label d-block mb-1">Nombre o número</label>
              <input type="text" className="modulo-input w-100" placeholder="Mesa 5" />
            </div>
            <div className="col-12 col-sm-6">
              <label className="modulo-label d-block mb-1">Capacidad</label>
              <input type="text" className="modulo-input w-100" defaultValue="4" />
            </div>
          </div>

          <div className="mb-4">
            <label className="modulo-label d-block mb-1">Zona</label>
            <select className="modulo-input w-100">
              <option>Salón</option>
              <option>Terraza</option>
            </select>
          </div>

          <div className="d-flex justify-content-end align-items-center gap-2">
            <Link to="/modulo-mesas" className="btn-modulo-outline text-decoration-none px-3 py-2">
              Cancelar
            </Link>
            <Link to="/modulo-mesas" className="btn-modulo-gold text-decoration-none">
              Guardar mesa
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgregarMesa;

