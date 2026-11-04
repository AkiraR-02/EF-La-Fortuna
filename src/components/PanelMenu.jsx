import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/PanelMenu.css";

export default function PanelMenu() {
  return (
    <div>
      <header className="panel-topbar position-fixed top-0 start-0 w-100 d-flex align-items-center px-4">
        <Link to="/" className="panel-brand text-white text-decoration-none fst-italic fw-semibold">
          LA FORTUNA
        </Link>
      </header>

      <aside className="panel-sidebar position-fixed start-0 bottom-0 p-4">
        <span className="panel-sidebar-heading d-block fw-bold text-uppercase mb-4">GESTIÓN</span>
        <ul className="list-unstyled p-0 m-0 d-flex flex-column gap-4">
          <li>
            <Link to="/resumen" className="panel-nav-link d-block text-decoration-none">
              Resumen
            </Link>
          </li>
          <li>
            <Link to="/modulo-reservas" className="panel-nav-link d-block text-decoration-none">
              Reservas
            </Link>
          </li>
          <li>
            <Link to="/modulo-mesas" className="panel-nav-link d-block text-decoration-none">
              Mesas
            </Link>
          </li>
          <li>
            <Link to="/modulo-platos" className="panel-nav-link d-block text-decoration-none">
              Platos
            </Link>
          </li>
          <li>
            <Link to="/modulo-horarios" className="panel-nav-link d-block text-decoration-none">
              Horarios
            </Link>
          </li>
          <li>
            <Link to="/modulo-reporte" className="panel-nav-link d-block text-decoration-none">
              Reporte
            </Link>
          </li>
        </ul>
      </aside>
    </div>
  );
}
