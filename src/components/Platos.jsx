import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Platos.css";

export default function Platos() {
  const [platos, setPlatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");

  const categorias = ["Todos", "Selva", "Mar", "Tradición", "Sierra"];

  useEffect(() => {
    fetch("http://localhost/idatrestaurant2025/public/api/listarplatos")
      .then((response) => response.json())
      .then((data) => {
        setPlatos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar platos:", error);
        setLoading(false);
      });
  }, []);

  const platosFiltrados = platos.filter((objplato) => {
    const estaEnCarta = Number(objplato.estadoplato) === 1;
    const coincideCategoria =
      categoriaActiva === "Todos" ||
      (objplato.categoria || "").toLowerCase() === categoriaActiva.toLowerCase();
    const coincideBusqueda = (objplato.nombreplato || "")
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());

    return estaEnCarta && coincideCategoria && coincideBusqueda;
  });

  return (
    <div>
      <Navegacion />

      <div className="platos-wrapper">
        <div className="container">
          <h1 className="carta-main-title text-uppercase mb-2">LA CARTA</h1>
          <p className="carta-subtitle mb-4">
            Elige algo para compartir. Los precios de esta demostración se
            pueden ajustar desde el panel administrador.
          </p>

          <div className="row gy-3 align-items-end mb-4">
            <div className="col-12 col-md-5">
              <label className="carta-search-label d-block mb-2">Buscar un plato</label>
              <input
                type="text"
                className="carta-search-input w-100 rounded-pill px-3"
                placeholder="Ej. Ceviche, Juane..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-7 d-flex justify-content-md-end flex-wrap gap-2">
              {categorias.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`carta-filter-btn rounded-pill px-3 py-1 ${categoriaActiva === cat ? "active" : ""
                    }`}
                  onClick={() => setCategoriaActiva(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <p className="text-center py-5">Cargando platos...</p>
          ) : platosFiltrados.length > 0 ? (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {platosFiltrados.map((objplato) => (
                <div className="col" key={objplato.idplato}>
                  <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                    <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                      <img
                        src={objplato.imagen}
                        className="carta-img w-100 h-100 d-block"
                      />
                    </div>
                    <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                      <h3 className="carta-dish-title fw-bold m-0">
                        {objplato.nombreplato}
                      </h3>
                      <span className="carta-dish-price fw-semibold text-nowrap">
                        S/ {objplato.precio}
                      </span>
                    </div>
                    <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-0">
                      {objplato.categoria}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-5">
              No se encontraron platos disponibles.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
