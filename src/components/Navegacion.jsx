import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/Navegacion.css";

export default function Navegacion() {
  return (
    <header className="header-fortuna position-absolute top-0 start-0 w-100 py-3">
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-dark p-0">
          <Link className="brand-title text-white text-decoration-none fst-italic fw-semibold" to="/">
            LA FORTUNA
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuFortuna"
            aria-controls="menuFortuna"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="menuFortuna">
            <ul className="navbar-nav align-items-center gap-lg-4 gap-2">
              <li className="nav-item">
                <Link className="nav-link-item text-white text-decoration-none fw-semibold" to="/">
                  Inicio
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link-item text-white text-decoration-none fw-semibold" to="/nosotros">
                  Nosotros
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link-item text-white text-decoration-none fw-semibold" to="/platos">
                  Platos
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link-item text-white text-decoration-none fw-semibold" to="/contacto">
                  Contacto
                </Link>
              </li>
              <li className="nav-item ms-lg-2">
                <Link className="btn-reservaciones d-inline-block bg-white text-dark fw-bold rounded-pill text-decoration-none px-4 py-2" to="/reservaciones">
                  Reservaciones
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
