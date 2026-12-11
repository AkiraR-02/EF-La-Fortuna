import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Reservaciones.css";

export default function Reservaciones() {
  const navigate = useNavigate();
  const [mesas, setMesas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [formData, setFormData] = useState({
    nombrecliente: "",
    telefono: "",
    correo: "",
    fechareserva: "",
    cantidadpersonas: "",
    horainicio: "",
    mesa: "",
    motivo: "",
  });

  const ahora = new Date();
  const fechaMinima = `${ahora.getFullYear()}-${String(
    ahora.getMonth() + 1
  ).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;

  const turnos = [
    { value: "12:00", label: "12:00 - 14:00" },
    { value: "14:00", label: "14:00 - 16:00" },
    { value: "18:00", label: "18:00 - 20:00" },
    { value: "20:00", label: "20:00 - 22:00" },
  ];

  useEffect(() => {
    const cargarDatos = () => {
      Promise.all([
        fetch("http://localhost/idatrestaurant2025/public/api/mesas").then((res) =>
          res.json()
        ),
        fetch("http://localhost/idatrestaurant2025/public/api/listareservas").then(
          (res) => res.json()
        ),
      ])
        .then(([dataMesas, dataReservas]) => {
          const activas = Array.isArray(dataMesas)
            ? dataMesas.filter((m) => Number(m.estadogeneral) === 1)
            : [];
          setMesas(activas);
          setReservas(Array.isArray(dataReservas) ? dataReservas : []);
        })
        .catch((error) => {
          console.error("Error al cargar datos de reserva:", error);
        });
    };

    cargarDatos();
    window.addEventListener("focus", cargarDatos);
    return () => window.removeEventListener("focus", cargarDatos);
  }, []);

  const capacidadesDisponibles = [
    ...new Set(mesas.map((m) => Number(m.cantidadsillas))),
  ].sort((a, b) => a - b);

  const filtrosCompletos = Boolean(
    formData.fechareserva && formData.cantidadpersonas && formData.horainicio
  );

  const mesasFiltradas = filtrosCompletos
    ? mesas
        .filter(
          (m) => Number(m.cantidadsillas) === Number(formData.cantidadpersonas)
        )
        .map((m) => {
          const reservasMesaDia = reservas.filter(
            (r) =>
              Number(r.estadoreserva) === 1 &&
              String(r.mesa) === String(m.idmesa) &&
              r.fechareserva === formData.fechareserva
          );

          const superaLimiteDiario = reservasMesaDia.length >= 4;
          const ocupadaEnTurno = reservasMesaDia.some(
            (r) => r.horainicio === formData.horainicio
          );

          return {
            ...m,
            noDisponible: superaLimiteDiario || ocupadaEnTurno,
          };
        })
    : [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "cantidadpersonas" ||
      name === "fechareserva" ||
      name === "horainicio"
        ? { mesa: "" }
        : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mesaSeleccionada = mesas.find(
      (m) => String(m.idmesa) === String(formData.mesa)
    );
    const mesaTexto = mesaSeleccionada
      ? `${mesaSeleccionada.nombremessa} - ${mesaSeleccionada.ubicacionmesa}`
      : `Mesa ${formData.mesa}`;
    const monto = Number(formData.cantidadpersonas) * 10;

    navigate("/confirmar-reserva", {
      state: {
        ...formData,
        mesa: Number(formData.mesa),
        cantidadpersonas: Number(formData.cantidadpersonas),
        mesaTexto,
        monto,
      },
    });
  };

  return (
    <div>
      <Navegacion />

      <div className="reservaciones-wrapper">
        <div className="container">
          <div className="row gy-4 align-items-start">
            <div className="col-12 col-lg-5 pt-lg-2">
              <span className="reserva-eyebrow d-block fw-semibold text-uppercase mb-2">LA FORTUNA - LIMA</span>
              <h1 className="reserva-main-title text-uppercase mb-3">
                RESERVA<br />
                TU MESA
              </h1>
              <p className="reserva-subtitle">
                Elige día, hora y tamaño de grupo. Revisaremos la
                disponibilidad antes de preparar tu solicitud.
              </p>
            </div>

            <div className="col-12 col-lg-7">
              <div className="reserva-form-card rounded-3 p-4">
                <h2 className="reserva-form-title fw-bold mb-3">Datos del titular</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="reserva-label d-block mb-1">Nombre y Apellido*</label>
                    <input
                      type="text"
                      name="nombrecliente"
                      maxLength="100"
                      className="reserva-input w-100 rounded-2 px-3"
                      value={formData.nombrecliente}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Teléfono / WhatsApp*</label>
                      <input
                        type="text"
                        name="telefono"
                        maxLength="20"
                        className="reserva-input w-100 rounded-2 px-3"
                        value={formData.telefono}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Correo Electrónico*</label>
                      <input
                        type="email"
                        name="correo"
                        maxLength="100"
                        className="reserva-input w-100 rounded-2 px-3"
                        value={formData.correo}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <hr className="reserva-form-divider my-3" />

                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Fecha de reserva*</label>
                      <input
                        type="date"
                        name="fechareserva"
                        min={fechaMinima}
                        className="reserva-input w-100 rounded-2 px-3"
                        value={formData.fechareserva}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Número de personas*</label>
                      <select
                        name="cantidadpersonas"
                        className="form-select reserva-input w-100 rounded-2 py-1 ps-3"
                        value={formData.cantidadpersonas}
                        onChange={handleChange}
                        required
                      >
                        <option value="">[Seleccionar personas]</option>
                        {capacidadesDisponibles.map((cap) => (
                          <option key={cap} value={cap}>
                            {cap} personas
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Hora / Turno*</label>
                      <select
                        name="horainicio"
                        className="form-select reserva-input w-100 rounded-2 py-1 ps-3"
                        value={formData.horainicio}
                        onChange={handleChange}
                        required
                      >
                        <option value="">[Seleccionar hora]</option>
                        {turnos.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="reserva-label d-block mb-1">Mesa / Zona*</label>
                      <select
                        name="mesa"
                        className="form-select reserva-input w-100 rounded-2 py-1 ps-3"
                        value={formData.mesa}
                        onChange={handleChange}
                        disabled={!filtrosCompletos}
                        required
                      >
                        <option value="">
                          {!filtrosCompletos
                            ? "Completa fecha, personas y hora"
                            : mesasFiltradas.some((m) => !m.noDisponible)
                            ? "[Seleccionar mesa]"
                            : "No hay mesas disponibles"}
                        </option>
                        {mesasFiltradas.map((m) => (
                          <option
                            key={m.idmesa}
                            value={m.idmesa}
                            disabled={m.noDisponible}
                          >
                            {m.nombremessa} - {m.ubicacionmesa} ({m.cantidadsillas} pers.)
                            {m.noDisponible ? " — Reservada" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <hr className="reserva-form-divider my-3" />

                  <div>
                    <label className="reserva-label d-block mb-1">
                      Notas adicionales (opcional)
                    </label>
                    <textarea
                      rows="3"
                      name="motivo"
                      maxLength="200"
                      className="reserva-textarea w-100 rounded-2 px-3 py-2"
                      value={formData.motivo}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="reserva-submit-btn d-block w-100 text-dark fw-bold text-uppercase text-center rounded-pill py-2 mt-3"
                  >
                    CONFIRMAR RESERVA
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
