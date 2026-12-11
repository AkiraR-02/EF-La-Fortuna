import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import ModuloMesas from "./ModuloMesas";
import "./css/Modulos.css";

function AgregarMesa() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombremessa: "",
    cantidadsillas: "4",
    ubicacionmesa: "",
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
        "http://localhost/idatrestaurant2025/public/api/savemesas",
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
        setFormData({ nombremessa: "", cantidadsillas: "4", ubicacionmesa: "" });
        navigate("/modulo-mesas");
        Swal.fire({
          icon: "success",
          title: "Éxito",
          text: result.message || "Mesa registrada correctamente",
        });
      } else if (response.status === 422) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Ocurrió un error al registrar la Mesa",
        });
        setErrors(result.errors || {});
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: result.message || "Ocurrió un error al registrar la Mesa",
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
      <ModuloMesas />

      <div className="modal-admin-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-admin-card w-100 rounded-3 p-4">
          <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">DISTRIBUCIÓN</span>
          <h2 className="modal-admin-title mb-3">Agregar mesa</h2>

          {message && (
            <div className="alert alert-danger py-2 small">{message}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Nombre o número</label>
                <input
                  type="text"
                  name="nombremessa"
                  maxLength="10"
                  className="modulo-input w-100"
                  placeholder="Mesa 5"
                  value={formData.nombremessa}
                  onChange={handleChange}
                  required
                />
                {errors.nombremessa && (
                  <small className="text-danger">
                    <strong>{errors.nombremessa[0]}</strong>
                  </small>
                )}
              </div>
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Capacidad</label>
                <input
                  type="number"
                  name="cantidadsillas"
                  min="1"
                  className="modulo-input w-100"
                  value={formData.cantidadsillas}
                  onChange={handleChange}
                  required
                />
                {errors.cantidadsillas && (
                  <small className="text-danger">
                    <strong>{errors.cantidadsillas[0]}</strong>
                  </small>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label className="modulo-label d-block mb-1">Zona</label>
              <select
                name="ubicacionmesa"
                className="modulo-input w-100"
                value={formData.ubicacionmesa}
                onChange={handleChange}
                required
              >
                <option value="">[Seleccionar]</option>
                <option value="Salón">Salón</option>
                <option value="Terraza">Terraza</option>
              </select>
              {errors.ubicacionmesa && (
                <small className="text-danger">
                  <strong>{errors.ubicacionmesa[0]}</strong>
                </small>
              )}
            </div>

            <div className="d-flex justify-content-end align-items-center gap-2">
              <Link to="/modulo-mesas" className="btn-modulo-outline text-decoration-none px-3 py-2">
                Cancelar
              </Link>
              <button
                type="submit"
                id="btn_registrar_mesa"
                className="btn-modulo-gold"
                disabled={isLoading}
              >
                {isLoading ? "Guardando..." : "Guardar mesa"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AgregarMesa;
