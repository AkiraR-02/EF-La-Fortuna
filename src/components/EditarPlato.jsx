import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import ModuloPlatos from "./ModuloPlatos";
import "./css/Modulos.css";

const EditarPlato = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombreplato: "",
    categoria: "",
    precio: "",
    imagen: "/img/platodefault.png",
    estadoplato: 1,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarPlato = async () => {
      try {
        const response = await fetch(
          `http://localhost/idatrestaurant2025/public/api/platos/${id}`
        );

        const data = await response.json();

        if (response.ok) {
          setFormData({
            nombreplato: data.nombreplato,
            categoria: data.categoria,
            precio: data.precio,
            imagen: data.imagen || "/img/platodefault.png",
            estadoplato: Number(data.estadoplato) === 1 ? 1 : 0,
          });
        } else {
          Swal.fire("Error", "No se encontró el plato", "error");
        }

        setLoading(false);
      } catch (error) {
        Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        setLoading(false);
      }
    };

    cargarPlato();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost/idatrestaurant2025/public/api/platos/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        navigate("/modulo-platos");
        Swal.fire(
          "Éxito",
          result.message || "Plato actualizado correctamente",
          "success"
        );
      } else {
        Swal.fire("Error", result.message || "No se pudo actualizar", "error");
      }
    } catch (error) {
      Swal.fire("Error", "No se pudo conectar con el servidor", "error");
    }
  };

  if (loading) {
    return <p>Cargando...</p>;
  }

  return (
    <div>
      <ModuloPlatos />

      <div className="modal-admin-overlay position-fixed top-0 start-0 w-100 vh-100 d-flex align-items-center justify-content-center p-3">
        <div className="modal-admin-card w-100 rounded-3 p-4">
          <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">CARTA</span>
          <h2 className="modal-admin-title mb-3">Editar plato</h2>

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Nombre</label>
                <input
                  type="text"
                  className="modulo-input w-100"
                  value={formData.nombreplato}
                  onChange={(e) =>
                    setFormData({ ...formData, nombreplato: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Categoría</label>
                <select
                  className="modulo-input w-100"
                  value={formData.categoria}
                  onChange={(e) =>
                    setFormData({ ...formData, categoria: e.target.value })
                  }
                  required
                >
                  <option value="">[Seleccionar]</option>
                  <option value="Selva">Selva</option>
                  <option value="Mar">Mar</option>
                  <option value="Tradición">Tradición</option>
                  <option value="Sierra">Sierra</option>
                </select>
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Precio (S/)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="modulo-input w-100"
                  value={formData.precio}
                  onChange={(e) =>
                    setFormData({ ...formData, precio: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-12 col-sm-6">
                <label className="modulo-label d-block mb-1">Estado</label>
                <select
                  className="modulo-input w-100"
                  value={formData.estadoplato}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      estadoplato: Number(e.target.value),
                    })
                  }
                  required
                >
                  <option value={1}>En carta</option>
                  <option value={0}>Oculto</option>
                </select>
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
              <button type="submit" className="btn-modulo-gold">
                Guardar cambios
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
};

export default EditarPlato;
