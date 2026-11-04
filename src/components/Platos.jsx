import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Platos.css";

export default function Platos() {
  return (
    <div>
      <Navegacion />

      <div className="platos-wrapper bg-black text-white">
        <div className="container">
          <h1 className="carta-main-title text-uppercase mb-2">LA CARTA</h1>
          <p className="carta-subtitle mb-4">
            Elige algo para compartir. Los precios de esta demostración se
            pueden ajustar desde el panel administrador.
          </p>

          <div className="row gy-3 align-items-end mb-4">
            <div className="col-12 col-md-5">
              <label className="carta-search-label d-block mb-2">Buscar un plato</label>
              <input type="text" className="carta-search-input w-100 border-0 rounded-pill px-3" />
            </div>

            <div className="col-12 col-md-7 d-flex justify-content-md-end flex-wrap gap-2">
              <button type="button" className="carta-filter-btn active rounded-pill px-3 py-1">
                Todos
              </button>
              <button type="button" className="carta-filter-btn rounded-pill px-3 py-1">
                Selva
              </button>
              <button type="button" className="carta-filter-btn rounded-pill px-3 py-1">
                Mar
              </button>
              <button type="button" className="carta-filter-btn rounded-pill px-3 py-1">
                Tradición
              </button>
            </div>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-aji.png"
                    alt="Aji de Gallina"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Aji de Gallina</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">TRADICION</span>
                <p className="carta-dish-desc mb-0">
                  Cremoso ají amarillo con pollo deshilachado, acompañado de
                  papa, huevo y arroz.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-juane.png"
                    alt="Juane"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Juane</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">SELVA</span>
                <p className="carta-dish-desc mb-0">
                  Arroz sazonado, envuelto en hoja y acompañado de yuca.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-cuy.png"
                    alt="Cuy Chactado"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Cuy Chactado</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">TRADICION</span>
                <p className="carta-dish-desc mb-0">
                  Cuy crocante y dorado, acompañado de papas doradas, mote y
                  ensalada fresca.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-tacacho.png"
                    alt="Tacacho con cecina"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Tacacho con cecina</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">SELVA</span>
                <p className="carta-dish-desc mb-0">
                  Plátano verde majado, acompañado de cecina ahumada y dorada.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-leche.png"
                    alt="Leche de Tigre"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Leche de Tigre</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">TRADICION</span>
                <p className="carta-dish-desc mb-0">
                  Leche de tigre fresca con pescado, langostinos, limón y un
                  toque de ají.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="carta-card rounded-3 p-3 h-100 d-flex flex-column">
                <div className="carta-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                  <img
                    src="/img/carta-pachamanca.png"
                    alt="Pachamanca"
                    className="carta-img w-100 h-100 d-block"
                  />
                </div>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-1">
                  <h3 className="carta-dish-title fw-bold m-0">Pachamanca</h3>
                  <span className="carta-dish-price fw-semibold text-nowrap">S/ 28.00</span>
                </div>
                <span className="carta-dish-tag d-block fw-semibold text-uppercase mb-2">SIERRA</span>
                <p className="carta-dish-desc mb-0">
                  Tradicional con carnes, pollo, papas, camote y choclo,
                  sazonada con hierbas andinas.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <button type="button" className="carta-more-btn d-inline-block bg-white text-dark fw-bold rounded-pill border-0 px-4 py-2">
              Cargar más
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
