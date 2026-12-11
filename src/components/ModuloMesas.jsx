import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloMesas() {
  const [mesas, setMesas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/idatrestaurant2025/public/api/mesas")
      .then((response) => response.json())
      .then((data) => {
        setMesas(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar mesas:", error);
        setLoading(false);
      });
  }, []);

  const cambiarEstadoMesa = async (objmesa) => {
    const nuevoEstado = Number(objmesa.estadogeneral) === 1 ? 0 : 1;

    Swal.fire({
      title: "¿Estás seguro?",
      text:
        nuevoEstado === 0
          ? "La mesa pasará a estado Oculta"
          : "La mesa volverá a estar Activa",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, cambiar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(
            `http://localhost/idatrestaurant2025/public/api/mesas/${objmesa.idmesa}`,
            {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                nombremessa: objmesa.nombremessa,
                cantidadsillas: objmesa.cantidadsillas,
                ubicacionmesa: objmesa.ubicacionmesa,
                estadogeneral: nuevoEstado,
              }),
            },
          );

          const data = await response.json();

          if (response.ok) {
            Swal.fire(
              "Cambiado",
              data.message || "Estado de la mesa actualizado correctamente",
              "success",
            );

            setMesas((prev) =>
              prev.map((m) =>
                m.idmesa === objmesa.idmesa
                  ? { ...m, estadogeneral: nuevoEstado }
                  : m,
              ),
            );
          } else {
            Swal.fire(
              "Error",
              data.message || "No se pudo cambiar el estado de la mesa",
              "error",
            );
          }
        } catch (error) {
          Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
      }
    });
  };

  const eliminarMesa = async (idmesa) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(
            `http://localhost/idatrestaurant2025/public/api/mesas/${idmesa}`,
            {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
            },
          );

          const data = await response.json();

          if (response.ok) {
            Swal.fire(
              "Eliminada",
              data.message || "Mesa eliminada correctamente",
              "success",
            );

            setMesas((prev) => prev.filter((m) => m.idmesa !== idmesa));
          } else {
            Swal.fire(
              "Error",
              data.message || "No se pudo eliminar la mesa",
              "error",
            );
          }
        } catch (error) {
          Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
      }
    });
  };

  if (loading) return <p>Cargando datos...</p>;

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
                  <th className="fw-bold text-uppercase">ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {mesas.length > 0 ? (
                  mesas.map((objmesa) => (
                    <tr key={objmesa.idmesa}>
                      <td className="align-middle fw-bold text-dark">
                        {objmesa.nombremessa}
                      </td>
                      <td className="align-middle">
                        {objmesa.cantidadsillas} personas
                      </td>
                      <td className="align-middle">{objmesa.ubicacionmesa}</td>
                      <td className="align-middle">
                        <span
                          className={`${
                            Number(objmesa.estadogeneral) === 1
                              ? "modulo-badge-ok"
                              : "modulo-badge-cancel"
                          } d-inline-block rounded-pill px-2 py-1 fw-semibold`}
                        >
                          {Number(objmesa.estadogeneral) === 1
                            ? "Activa"
                            : "Oculta"}
                        </span>
                      </td>
                      <td className="align-middle">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() => cambiarEstadoMesa(objmesa)}
                          >
                            {Number(objmesa.estadogeneral) === 1
                              ? "Ocultar"
                              : "Mostrar"}
                          </button>
                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() => eliminarMesa(objmesa.idmesa)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      No hay mesas registradas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
