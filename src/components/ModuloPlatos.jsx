import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export const ModuloPlatos = () => {
  const navigate = useNavigate(); // Dependencia para linkear a otro componente

  const [plato, setPlato] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/idatrestaurant2025/public/api/listarplatos") // ejemplo de API local
      .then((response) => response.json())
      .then((data) => {
        setPlato(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar Clientes:", error);
        setLoading(false);
      });
  }, []);

  // Cambiar estado Plato

  const cambiarEstadoPlato = async (objplato) => {
    const nuevoEstado = Number(objplato.estadoplato) === 1 ? 0 : 1;

    Swal.fire({
      title: "¿Estás seguro?",
      text:
        nuevoEstado === 0
          ? "El plato pasará a estado Oculto"
          : "El plato volverá a estar En carta",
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
            `http://localhost/idatrestaurant2025/public/api/platos/${objplato.idplato}`,
            {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                nombreplato: objplato.nombreplato,
                categoria: objplato.categoria,
                precio: objplato.precio,
                imagen: objplato.imagen,
                estadoplato: nuevoEstado,
              }),
            },
          );

          const data = await response.json();

          if (response.ok) {
            Swal.fire(
              "Cambiado",
              data.message || "Estado del plato actualizado correctamente",
              "success",
            );

            setPlato((prev) =>
              prev.map((p) =>
                p.idplato === objplato.idplato
                  ? { ...p, estadoplato: nuevoEstado }
                  : p,
              ),
            );
          } else {
            Swal.fire(
              "Error",
              data.message || "No se pudo cambiar el estado del plato",
              "error",
            );
          }
        } catch (error) {
          Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
      }
    });
  };

  // Fin de cambiar estado

  // Eliminar Plato

  const eliminarPlato = async (idplato) => {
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
            `http://localhost/idatrestaurant2025/public/api/platos/${idplato}`,
            {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
            },
          );

          const data = await response.json();

          if (response.ok) {
            Swal.fire(
              "Eliminado",
              data.message || "Plato eliminado correctamente",
              "success",
            );

            // Refrescar lista localmente sin recargar la página
            setPlato((prev) => prev.filter((p) => p.idplato !== idplato));
          } else {
            Swal.fire(
              "Error",
              data.message || "No se pudo eliminar el plato",
              "error",
            );
          }
        } catch (error) {
          Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
      }
    });
  };

  // Fin de eliminar

  if (loading) return <p>Cargando datos...</p>;
  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">
              CARTA
            </span>
            <h1 className="modulo-title mb-0">Platos</h1>
          </div>

          <Link
            to="/agregar-plato"
            className="btn-modulo-gold text-decoration-none"
          >
            + Agregar plato
          </Link>
        </div>

        <div className="modulo-card p-4">
          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">IMAGEN</th>
                  <th className="fw-bold text-uppercase">PLATO</th>
                  <th className="fw-bold text-uppercase">CATEGORÍA</th>
                  <th className="fw-bold text-uppercase">PRECIO</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                  <th className="fw-bold text-uppercase">ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {plato.length > 0 ? (
                  plato.map((objplato) => (
                    <tr key={objplato.idplato}>
                      <td className="align-middle">
                        <img
                          src={objplato.imagen}
                          className="modulo-thumb rounded"
                        />
                      </td>
                      <td className="align-middle fw-bold text-dark">
                        {objplato.nombreplato}
                      </td>
                      <td className="align-middle">{objplato.categoria}</td>
                      <td className="align-middle">
                        S/ {objplato.precio}
                      </td>
                      <td className="align-middle">
                        <span
                          className={`${Number(objplato.estadoplato) === 1
                            ? "modulo-badge-ok"
                            : "modulo-badge-cancel"
                            } d-inline-block rounded-pill px-2 py-1 fw-semibold`}
                        >
                          {Number(objplato.estadoplato) === 1
                            ? "En carta"
                            : "Oculto"}
                        </span>
                      </td>
                      <td className="align-middle">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() => cambiarEstadoPlato(objplato)}
                          >
                            {Number(objplato.estadoplato) === 1
                              ? "Ocultar"
                              : "Mostrar"}
                          </button>

                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() =>
                              navigate(`/editarplato/${objplato.idplato}`)
                            }
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() => eliminarPlato(objplato.idplato)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      No hay platos registrados.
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
};
export default ModuloPlatos;

/* 
<tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/juanes.png"
                        alt="Juane"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">Juane</span>
                    </div>
                  </td>
                  <td className="align-middle">Selva</td>
                  <td className="align-middle">S/ 28.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/ceviche.png"
                        alt="Ceviche"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">Ceviche</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 32.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/trucha.png"
                        alt="Trucha frita"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">Trucha frita</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 35.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/tacacho.png"
                        alt="Tacacho con cecina"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">
                        Tacacho con cecina
                      </span>
                    </div>
                  </td>
                  <td className="align-middle">Selva</td>
                  <td className="align-middle">S/ 34.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/leche-tigre.png"
                        alt="Leche de tigre"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">Leche de tigre</span>
                    </div>
                  </td>
                  <td className="align-middle">Mar</td>
                  <td className="align-middle">S/ 20.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="align-middle">
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src="/img/pachamanca.png"
                        alt="Pachamanca"
                        className="modulo-thumb rounded"
                      />
                      <span className="fw-bold text-dark">Pachamanca</span>
                    </div>
                  </td>
                  <td className="align-middle">Tradición</td>
                  <td className="align-middle">S/ 42.00</td>
                  <td className="align-middle">
                    <span className="modulo-badge-ok d-inline-block rounded-pill px-2 py-1 fw-semibold">
                      En carta
                    </span>
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <button type="button" className="btn-modulo-outline">
                        Ocultar
                      </button>
                      <button type="button" className="btn-modulo-outline">
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>

 */
