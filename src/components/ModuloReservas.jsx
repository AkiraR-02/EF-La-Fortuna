import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import PanelMenu from "./PanelMenu";
import "./css/Modulos.css";

export default function ModuloReservas() {
  const [reservas, setReservas] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filtros, setFiltros] = useState({
    buscar: "",
    estado: "Todas",
    desde: "",
    hasta: "",
    personas: "Cualquiera",
    mesa: "Todas",
    pago: "Todos",
  });

  useEffect(() => {
    Promise.all([
      fetch("http://localhost/idatrestaurant2025/public/api/listareservas").then(
        (res) => res.json()
      ),
      fetch("http://localhost/idatrestaurant2025/public/api/mesas").then((res) =>
        res.json()
      ),
    ])
      .then(([dataReservas, dataMesas]) => {
        setReservas(Array.isArray(dataReservas) ? dataReservas : []);
        setMesas(Array.isArray(dataMesas) ? dataMesas : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar reservas:", error);
        setLoading(false);
      });
  }, []);

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const limpiarFiltros = () => {
    setFiltros({
      buscar: "",
      estado: "Todas",
      desde: "",
      hasta: "",
      personas: "Cualquiera",
      mesa: "Todas",
      pago: "Todos",
    });
  };

  const cancelarReserva = async (objreserva) => {
    Swal.fire({
      title: "¿Cancelar reserva?",
      text: `La reserva de ${objreserva.nombrecliente} pasará a estado Cancelada`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, cancelar",
      cancelButtonText: "Volver",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch(
            `http://localhost/idatrestaurant2025/public/api/reservas/${objreserva.idreserva}`,
            {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ estadoreserva: 0 }),
            }
          );

          const data = await response.json();

          if (response.ok) {
            Swal.fire(
              "Cancelada",
              data.message || "Reserva cancelada correctamente",
              "success"
            );

            setReservas((prev) =>
              prev.map((r) =>
                r.idreserva === objreserva.idreserva
                  ? { ...r, estadoreserva: 0 }
                  : r
              )
            );
          } else {
            Swal.fire(
              "Error",
              data.message || "No se pudo cancelar la reserva",
              "error"
            );
          }
        } catch (error) {
          Swal.fire("Error", "No se pudo conectar con el servidor", "error");
        }
      }
    });
  };

  const capacidadesDisponibles = [
    ...new Set(mesas.map((m) => Number(m.cantidadsillas))),
  ].sort((a, b) => a - b);

  const reservasFiltradas = reservas.filter((r) => {
    const texto = filtros.buscar.trim().toLowerCase();
    const coincideBuscar =
      !texto ||
      (r.nombrecliente || "").toLowerCase().includes(texto) ||
      (r.telefono || "").toLowerCase().includes(texto) ||
      (r.correo || "").toLowerCase().includes(texto);

    const coincideEstado =
      filtros.estado === "Todas" ||
      (filtros.estado === "Confirmada" && Number(r.estadoreserva) === 1) ||
      (filtros.estado === "Cancelada" && Number(r.estadoreserva) === 0);

    const coincideDesde = !filtros.desde || r.fechareserva >= filtros.desde;
    const coincideHasta = !filtros.hasta || r.fechareserva <= filtros.hasta;

    const coincidePersonas =
      filtros.personas === "Cualquiera" ||
      Number(r.cantidadpersonas) === Number(filtros.personas);

    const coincideMesa =
      filtros.mesa === "Todas" || String(r.mesa) === String(filtros.mesa);

    const coincidePago =
      filtros.pago === "Todos" ||
      (r.tipopago || "").toLowerCase() === filtros.pago.toLowerCase();

    return (
      coincideBuscar &&
      coincideEstado &&
      coincideDesde &&
      coincideHasta &&
      coincidePersonas &&
      coincideMesa &&
      coincidePago
    );
  });

  if (loading) return <p>Cargando datos...</p>;

  return (
    <div>
      <PanelMenu />

      <main className="modulo-workspace">
        <span className="modulo-eyebrow d-block fw-bold text-uppercase mb-1">AGENDA</span>
        <h1 className="modulo-title mb-2">Reservas</h1>
        <p className="modulo-subtitle mb-4">
          Consulta y administra las solicitudes registradas en el restaurante.
        </p>

        <div className="modulo-card p-4">
          <div className="row g-3 mb-3">
            <div className="col-12 col-lg-6">
              <label className="modulo-label d-block mb-1">Buscar</label>
              <input
                type="text"
                name="buscar"
                className="modulo-input w-100"
                placeholder="Nombre o teléfono"
                value={filtros.buscar}
                onChange={handleFiltroChange}
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Estado</label>
              <select
                name="estado"
                className="modulo-input w-100"
                value={filtros.estado}
                onChange={handleFiltroChange}
              >
                <option value="Todas">Todas</option>
                <option value="Confirmada">Confirmada</option>
                <option value="Cancelada">Cancelada</option>
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Desde</label>
              <input
                type="date"
                name="desde"
                className="modulo-input w-100"
                value={filtros.desde}
                onChange={handleFiltroChange}
              />
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Hasta</label>
              <input
                type="date"
                name="hasta"
                className="modulo-input w-100"
                value={filtros.hasta}
                onChange={handleFiltroChange}
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Personas</label>
              <select
                name="personas"
                className="modulo-input w-100"
                value={filtros.personas}
                onChange={handleFiltroChange}
              >
                <option value="Cualquiera">Cualquiera</option>
                {capacidadesDisponibles.map((cap) => (
                  <option key={cap} value={cap}>
                    {cap} personas
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Mesa</label>
              <select
                name="mesa"
                className="modulo-input w-100"
                value={filtros.mesa}
                onChange={handleFiltroChange}
              >
                <option value="Todas">Todas las mesas</option>
                {mesas.map((m) => (
                  <option key={m.idmesa} value={m.idmesa}>
                    {m.nombremessa} - {m.ubicacionmesa}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <label className="modulo-label d-block mb-1">Pago</label>
              <select
                name="pago"
                className="modulo-input w-100"
                value={filtros.pago}
                onChange={handleFiltroChange}
              >
                <option value="Todos">Todos</option>
                <option value="Tarjeta">Tarjeta</option>
                <option value="Efectivo">Efectivo</option>
                <option value="Yape">Yape</option>
              </select>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-md-6 col-lg-3">
              <button
                type="button"
                className="btn-modulo-outline w-100 py-2"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            </div>
          </div>

          <p className="modulo-text-muted mt-3 mb-3">
            {reservasFiltradas.length}{" "}
            {reservasFiltradas.length === 1 ? "reserva" : "reservas"}
          </p>

          <div className="table-responsive">
            <table className="modulo-table w-100">
              <thead>
                <tr>
                  <th className="fw-bold text-uppercase">CLIENTE</th>
                  <th className="fw-bold text-uppercase">FECHA Y HORA</th>
                  <th className="fw-bold text-uppercase">PERSONAS</th>
                  <th className="fw-bold text-uppercase">MESA</th>
                  <th className="fw-bold text-uppercase">NOTAS</th>
                  <th className="fw-bold text-uppercase">ESTADO</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {reservasFiltradas.length > 0 ? (
                  reservasFiltradas.map((r) => (
                    <tr key={r.idreserva}>
                      <td className="align-middle">
                        <span className="d-block fw-bold text-dark">
                          {r.nombrecliente}
                        </span>
                        <span className="modulo-text-muted d-block">
                          {r.telefono}
                        </span>
                        <span className="modulo-text-muted d-block">
                          {r.correo}
                        </span>
                      </td>
                      <td className="align-middle">
                        <span className="d-block fw-bold text-dark">
                          {r.fechareserva}
                        </span>
                        <span className="modulo-text-muted d-block">
                          {r.horainicio} - {r.horafin}
                        </span>
                      </td>
                      <td className="align-middle fw-bold text-dark">
                        {r.cantidadpersonas}
                      </td>
                      <td className="align-middle fw-bold text-dark">
                        {r.nombremessa} · {r.ubicacionmesa}
                      </td>
                      <td className="align-middle">
                        <span className="modulo-text-muted">
                          {r.motivo || "—"}
                        </span>
                      </td>
                      <td className="align-middle">
                        <span
                          className={`${
                            Number(r.estadoreserva) === 1
                              ? "modulo-badge-ok"
                              : "modulo-badge-cancel"
                          } d-inline-block rounded-pill px-2 py-1 fw-semibold mb-1`}
                        >
                          {Number(r.estadoreserva) === 1
                            ? "Confirmada"
                            : "Cancelada"}
                        </span>
                        <span className="modulo-text-muted d-block">
                          {r.tipopago} (S/ {Number(r.monto).toFixed(2)})
                        </span>
                      </td>
                      <td className="align-middle">
                        {Number(r.estadoreserva) === 1 ? (
                          <button
                            type="button"
                            className="btn-modulo-outline"
                            onClick={() => cancelarReserva(r)}
                          >
                            Cancelar
                          </button>
                        ) : (
                          <span className="modulo-text-muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No hay reservas en esta vista.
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
