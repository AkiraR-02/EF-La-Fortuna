import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Inicio.css";

export default function Inicio() {
  return (
    <div>
      <Navegacion />

      <div className="inicio-wrapper bg-black text-white pb-5">
        <section className="bg-black">
          <div className="hero-box position-relative mx-auto d-flex align-items-center overflow-hidden">
            <img
              src="/img/hero-bg.png"
              alt="Platos La Fortuna"
              className="hero-bg-img position-absolute top-0 start-0 w-100 h-100"
            />
            <div className="hero-overlay position-absolute top-0 start-0 w-100 h-100"></div>
            <div className="container hero-container position-relative">
              <div className="hero-content">
                <h1 className="hero-title text-uppercase mb-4">
                  PEQUEÑOS<br />
                  PLACERES, GRANDES<br />
                  MOMENTOS
                </h1>
                <Link to="/nosotros" className="hero-btn d-inline-block bg-white text-dark fw-bold rounded-pill text-decoration-none px-4 py-2">
                  ¿Quienes somos?
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="menu-section-title text-center mb-5">Lo mejor del menú</h2>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img src="/img/juanes.png" alt="Juanes" className="dish-img w-100 h-100 d-block" />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Juanes</h3>
                  <p className="dish-desc mb-0">
                    Arroz sazonado con palillo y especias de la selva, envuelto
                    con un tierno trozo de gallina y yuca dorada en hoja de bijao.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img src="/img/ceviche.png" alt="Ceviche" className="dish-img w-100 h-100 d-block" />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Ceviche</h3>
                  <p className="dish-desc mb-0">
                    Filete de pescado fresco marinado en jugo de limones,
                    acompañado de cebolla roja juliana, choclo tierno y camote
                    glaseado.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img src="/img/cuy.png" alt="Cuy Chactado" className="dish-img w-100 h-100 d-block" />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Cuy Chactado</h3>
                  <p className="dish-desc mb-0">
                    Crujiente cuy entero, marinado con especias y hierbas
                    aromáticas, servido con papas doradas y zarza criolla.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img
                      src="/img/tacacho.png"
                      alt="Tacacho con Cecina"
                      className="dish-img w-100 h-100 d-block"
                    />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Tacacho con Cecina</h3>
                  <p className="dish-desc mb-0">
                    Majado tradicional de plátano verde ahumado con manteca de
                    cerdo, acompañado de finas láminas de cecina asada y salsa
                    de ají cocona.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img
                      src="/img/leche-tigre.png"
                      alt="Leche de Tigre"
                      className="dish-img w-100 h-100 d-block"
                    />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Leche de Tigre</h3>
                  <p className="dish-desc mb-0">
                    Concentrado de jugo de limón, trozos de pescado fresco y ají
                    limo servido en copa, coronado con chicharrón de calamar y
                    chips de plátano.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="dish-card rounded-3 p-3 h-100 d-flex flex-column">
                  <div className="dish-img-wrapper w-100 rounded-2 overflow-hidden mb-3">
                    <img
                      src="/img/pachamanca.png"
                      alt="Pachamanca"
                      className="dish-img w-100 h-100 d-block"
                    />
                  </div>
                  <h3 className="dish-title fw-bold mb-2">Pachamanca</h3>
                  <p className="dish-desc mb-0">
                    Carnes marinadas al horno con hierbas andinas (huacatay),
                    acompañadas de papas nativas, choclo, camote y habas
                    sancochadas al estilo ancestral.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-5">
              <Link to="/reservaciones" className="hero-btn d-inline-block bg-white text-dark fw-bold rounded-pill text-decoration-none px-4 py-2">
                Reserva ya!
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
