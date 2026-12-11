import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import ModuloPlatos from "./ModuloPlatos";
import "./css/Modulos.css";

function AgregarPlato() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombreplato: "",
    categoria: "",
    precio: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setErrors({});
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost/idatrestaurant2025/public/api/saveplatos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setFormData({ nombreplato: "", categoria: "", precio: "" });
        navigate("/modulo-platos");
        Swal.fire({
          icon: "success",
          title: "Éxito",
          text: result.message || "Plato registrado correctamente",
        });
      } else if (response.status === 422) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Ocurrió un error al registrar el Plato",
        });
        setErrors(result.errors || {});
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Ocurrió un error al registrar el Plato",
        });
      }
    } catch (error) {
      setMessage("Error de conexión con el servidor.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <ModuloPlatos />

      <div className="modal-admin-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-admin-card w-100 rounded-3 p-4">
          <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">CARTA</span>
          <h2 className="modal-admin-title mb-3">Agregar plato</h2>

          {message && (
            <div className="alert alert-danger py-2 small">{message}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Nombre</label>
                <input
                  type="text"
                  name="nombreplato"
                  maxLength="100"
                  className="modulo-input w-100"
                  value={formData.nombreplato}
                  onChange={handleChange}
                  required
                />
                {errors.nombreplato && (
                  <small className="text-danger">
                    <strong>{errors.nombreplato[0]}</strong>
                  </small>
                )}
              </div>
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Categoría</label>
                <select
                  name="categoria"
                  className="modulo-input w-100"
                  value={formData.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="">[Seleccionar]</option>
                  <option value="Selva">Selva</option>
                  <option value="Mar">Mar</option>
                  <option value="Tradición">Tradición</option>
                  <option value="Sierra">Sierra</option>
                </select>
                {errors.categoria && (
                  <small className="text-danger">
                    <strong>{errors.categoria[0]}</strong>
                  </small>
                )}
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Precio (S/)</label>
                <input
                  type="number"
                  name="precio"
                  step="0.01"
                  min="0"
                  className="modulo-input w-100"
                  value={formData.precio}
                  onChange={handleChange}
                  required
                />
                {errors.precio && (
                  <small className="text-danger">
                    <strong>{errors.precio[0]}</strong>
                  </small>
                )}
              </div>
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
                <span className="fw-bold small text-dark mb-1">Cargar imagen</span>
                <span className="modulo-text-muted">Arrastra tu archivo aquí o haz clic para seleccionarlo</span>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="submit"
                id="btn_registrar"
                className="btn-modulo-gold"
                disabled={isLoading}
              >
                {isLoading ? "Guardando..." : "Guardar plato"}
              </button>
              <Link to="/modulo-platos" className="btn-modulo-outline text-decoration-none px-3 py-2">
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AgregarPlato;
