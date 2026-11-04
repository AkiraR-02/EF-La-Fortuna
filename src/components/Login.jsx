import "bootstrap/dist/css/bootstrap.min.css";
import "./css/Login.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login-wrapper min-vh-100 w-100 d-flex align-items-center justify-content-center p-3">
      <div className="login-card w-100 rounded-3 p-4 text-white">
        <div className="login-logo fst-italic fw-semibold mb-4">LA FORTUNA</div>

        <span className="login-eyebrow d-block fw-semibold text-uppercase mb-1">ADMINISTRACIÓN</span>
        <h1 className="login-title fw-semibold mb-1">Iniciar sesión</h1>
        <p className="login-subtitle mb-3">
          Accede al panel de gestión del restaurante.
        </p>

        <form>
          <div className="mb-3">
            <label className="login-label d-block mb-1">Usuario</label>
            <input type="text" className="login-input w-100 border-0 rounded-1 px-2" />
          </div>

          <div className="mb-3">
            <label className="login-label d-block mb-1">Contraseña</label>
            <input type="password" className="login-input w-100 border-0 rounded-1 px-2" />
          </div>

          <Link to="/resumen" className="login-btn d-block w-100 text-center text-decoration-none text-white fw-semibold rounded-2 py-2 mt-3">
            Ingresar
          </Link>
        </form>
      </div>
    </div>
  );
}
