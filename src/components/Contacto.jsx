import "bootstrap/dist/css/bootstrap.min.css";
import Navegacion from "./Navegacion";
import Footer from "./Footer";
import "./css/Contacto.css";

export default function Contacto() {
  return (
    <div>
      <Navegacion />

      <div className="contacto-wrapper bg-black text-white">
        <div className="container">
          <span className="contacto-eyebrow d-block fw-semibold text-uppercase mb-2">LA FORTUNA - LIMA</span>
          <h1 className="contacto-title mb-3">
            Nos<br />
            encontramos<br />
            en la mesa
          </h1>
          <p className="contacto-subtitle mb-5">
            ¿Quieres visitarnos o tienes alguna consulta? Aquí encontrarás
            cómo llegar y cómo comunicarte con nosotros.
          </p>

          <div className="row g-3 align-items-stretch">
            <div className="col-12 col-lg-7">
              <div className="contacto-card rounded-3 p-4 h-100 d-flex flex-column">
                <span className="contacto-card-eyebrow d-block fw-semibold text-uppercase mb-1">CÓMO LLEGAR</span>
                <h3 className="contacto-card-title fw-semibold mb-3">Estamos en Miraflores</h3>
                <div className="contacto-map-wrapper position-relative flex-grow-1 w-100 rounded-2 overflow-hidden">
                  <iframe
                    title="Mapa de Miraflores"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2026.9944250802757!2d-77.0313529218527!3d-12.122786292707142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8199ea33425%3A0xbfe3626e9c3a156a!2sMiraflores!5e0!3m2!1ses!2spe!4v1793826575177!5m2!1ses!2spe"
                    className="position-absolute top-0 start-0 w-100 h-100 border-0 d-block"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-5 d-flex flex-column gap-3">
              <div className="contacto-card rounded-3 p-4">
                <span className="contacto-card-eyebrow d-block fw-semibold text-uppercase mb-1">VISÍTANOS</span>
                <h3 className="contacto-card-title fw-semibold mb-3">Dirección</h3>
                <div className="contacto-card-text">
                  <p className="mb-1">Av. La Fortuna 777</p>
                  <p className="mb-1">Urb. El Dorado Miraflores</p>
                  <p className="mb-0">Lima, Perú</p>
                </div>
              </div>

              <div className="contacto-card rounded-3 p-4">
                <span className="contacto-card-eyebrow d-block fw-semibold text-uppercase mb-1">ESTAMOS PAR AYUDARTE</span>
                <h3 className="contacto-card-title fw-semibold mb-3">Atención al cliente</h3>

                <div className="mb-3">
                  <span className="contacto-label d-block">Teléfono</span>
                  <p className="contacto-value mb-0">(01) 555-0888</p>
                </div>

                <div className="mb-3">
                  <span className="contacto-label d-block">WhatsApp</span>
                  <p className="contacto-value mb-0">+51 987 123 654</p>
                </div>

                <div className="mb-3">
                  <span className="contacto-label d-block">Correo</span>
                  <p className="contacto-value mb-0">contacto@restaurantefortuna.pe</p>
                </div>

                <div className="mb-0">
                  <span className="contacto-label d-block mb-1">Redes sociales</span>
                  <div className="d-flex align-items-center gap-3">
                    <a href="#!" className="contacto-social-link text-white d-inline-flex align-items-center justify-content-center text-decoration-none" aria-label="Facebook">
                      <svg viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                    </a>
                    <a href="#!" className="contacto-social-link text-white d-inline-flex align-items-center justify-content-center text-decoration-none" aria-label="Twitter">
                      <svg viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
                      </svg>
                    </a>
                    <a href="#!" className="contacto-social-link text-white d-inline-flex align-items-center justify-content-center text-decoration-none" aria-label="Discord">
                      <svg viewBox="0 0 24 24">
                        <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.894.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                    </a>
                    <a href="#!" className="contacto-social-link text-white d-inline-flex align-items-center justify-content-center text-decoration-none" aria-label="LinkedIn">
                      <svg viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="contacto-card rounded-3 px-4 py-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                <span className="contacto-card-eyebrow fw-semibold text-uppercase mb-0">HORARIO</span>
                <span className="contacto-horario-text">
                  Lunes a Sabado , 12:00-22:00 y 18:00-22:00
                </span>
              </div>
            </div>
          </div>

          <hr className="contacto-divider my-5" />

          <div className="row gy-4 align-items-start">
            <div className="col-12 col-lg-4">
              <span className="contacto-eyebrow d-block fw-semibold text-uppercase mb-2">¿TE AYUDAMOS?</span>
              <h2 className="faq-main-title">
                Preguntas<br />
                frecuentes
              </h2>
            </div>

            <div className="col-12 col-lg-8">
              <div className="faq-list">
                <div className="faq-item d-flex align-items-center justify-content-between py-3 px-1">
                  <span>¿Cómo puedo reservar una mesa?</span>
                  <span className="faq-plus">+</span>
                </div>
                <div className="faq-item d-flex align-items-center justify-content-between py-3 px-1">
                  <span>¿Puedo cambiar o cancelar mi reserva?</span>
                  <span className="faq-plus">+</span>
                </div>
                <div className="faq-item d-flex align-items-center justify-content-between py-3 px-1">
                  <span>¿El pago con tarjeta es real?</span>
                  <span className="faq-plus">+</span>
                </div>
                <div className="faq-item d-flex align-items-center justify-content-between py-3 px-1">
                  <span>¿Todos los platos están disponibles cada día?</span>
                  <span className="faq-plus">+</span>
                </div>
                <div className="faq-item d-flex align-items-center justify-content-between py-3 px-1">
                  <span>¿Puedo consultar por una ocasión especial?</span>
                  <span className="faq-plus">+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
