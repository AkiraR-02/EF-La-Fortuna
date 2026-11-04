import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Nosotros.css";

export default function Nosotros() {
  return (
    <div>
      <Navegacion />

      <div className="nosotros-wrapper bg-black text-white">
        <div className="container">
          <div className="row gy-4 align-items-start">
            <div className="col-12 col-lg-6">
              <span className="nosotros-eyebrow d-block fw-semibold text-uppercase mb-2">NUESTRA MESA</span>
              <h1 className="nosotros-hero-title mb-3">
                La comida<br />
                sabe mejor<br />
                cuando se<br />
                comparte.
              </h1>
              <p className="nosotros-lead mb-4">
                La Fortuna reúne una carta de sabores peruanos pensada para
                disfrutar en buena compañía.
              </p>
              <Link to="/platos" className="nosotros-btn d-inline-block bg-white text-dark fw-bold rounded-pill text-decoration-none px-4 py-2">
                Conoce los platos
              </Link>
            </div>

            <div className="col-12 col-lg-6">
              <div className="w-100 overflow-hidden rounded-1">
                <img
                  src="/img/nosotros-mesa.png"
                  alt="Nuestra mesa en La Fortuna"
                  className="nosotros-img w-100 h-auto d-block"
                />
              </div>
            </div>
          </div>

          <hr className="nosotros-divider my-5" />

          <div className="pb-5">
            <div className="row gy-4 align-items-start">
              <div className="col-12 col-lg-5">
                <span className="nosotros-eyebrow d-block fw-semibold text-uppercase mb-2">NUESTRA PROPUESTA</span>
                <h2 className="nosotros-section-title">
                  Un recorrido<br />
                  por sabores<br />
                  del Perú
                </h2>
              </div>

              <div className="col-12 col-lg-7">
                <div className="nosotros-body-text pt-lg-4">
                  <p className="mb-3">
                    En la carta conviven platos de la selva, preparaciones
                    marinas y clásicos de la cocina peruana. Cada plato llega
                    a la mesa para ser parte de una buena conversación.
                  </p>
                  <p className="mb-0">
                    Queremos que cada visita se sienta sencilla: elegir algo
                    rico, compartirlo y quedarse un rato más.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="nosotros-cta-band py-5">
          <div className="container py-3">
            <span className="nosotros-eyebrow d-block fw-semibold text-uppercase mb-2">LA FORTUNA - LIMA</span>
            <h2 className="nosotros-cta-title mb-4">
              Nos vemos<br />
              alrededor<br />
              de la mesa
            </h2>
            <Link to="/reservaciones" className="nosotros-btn d-inline-block bg-white text-dark fw-bold rounded-pill text-decoration-none px-4 py-2">
              Reserva tu mesa
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
