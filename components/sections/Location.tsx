
import Reveal from "@/components/animations/Reveal";
import AppointmentRequestForm from "@/components/sections/AppointmentRequestForm";

export default function Location() {
  return (
    <section className="location-section" id="contacto">
      <div className="location-container">

        <Reveal direction="up" className="location-intro">
          <span className="location-label">VEN A CONOCERNOS</span>
          <h2>Estamos cerca de ti</h2>
          <p>
            Un espacio pensado para acompañarte y cuidar de tu
            bienestar emocional. Estaremos encantados de recibirte
            en SINTES Psicología.
          </p>
        </Reveal>

        <div className="location-content">

          {/* TARJETA DE CONTACTO */}
          <Reveal direction="left" className="location-card">
            <div className="location-icon">
              <span>⌖</span>
            </div>

            <div className="location-details">
              <span className="location-subtitle">
                NUESTRA CONSULTA
              </span>

              <h3>SINTES Psicología</h3>

              <p>
                Av. de los Descubrimientos, S/N<br />
                Ciudad Expo, Circuito II<br />
                Mairena del Aljarafe, Sevilla
              </p>

              {/* TELÉFONO Y WHATSAPP */}
              <div className="location-contact-links">

                <a
                  href="tel:+34622765231"
                  className="phone-link"
                >
                  ☎ +34 622 76 52 31
                </a>

                <a
                  href="https://wa.me/34622765231?text=Hola%2C%20me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n%20sobre%20vuestros%20servicios."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-link"
                  aria-label="Contactar por WhatsApp"
                >
                  <svg
                    viewBox="0 0 32 32"
                    width="25"
                    height="25"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M16 .5A15.4 15.4 0 0 0 2.7 23.7L.5 31.5l8-2.1A15.5 15.5 0 1 0 16 .5Zm0 28.1a12.7 12.7 0 0 1-6.5-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5A12.6 12.6 0 1 1 16 28.6Zm7-9.4c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2s-.9 1.1-1.1 1.3c-.2.2-.4.2-.8.1a10.3 10.3 0 0 1-3.1-1.9 11.6 11.6 0 0 1-2.1-2.6c-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7l-1.2-2.9c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4 6.3 5.6.9.4 1.6.6 2.1.7.9.3 1.8.2 2.5.1.8-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5Z"
                    />
                  </svg>
                </a>
                <span>WhatsApp</span>
              </div>

             {/* BOTÓN DOCTORALIA */}
              <a
                href="https://www.doctoralia.es/clinicas/sintes-psicologia?saasonly=true#contact-section"
                target="_blank"
                rel="noopener noreferrer"
                className="doctoralia-button"
                aria-label="Visitar el perfil de SINTES Psicología en Doctoralia"
              >
                <img
                  src="/images/doctoralia-logo.png"
                  alt="Doctoralia"
                />
                <span>Ver nuestro perfil</span>
                <span className="doctoralia-arrow">↗</span>
              </a>

            </div>
          </Reveal>

          {/* MAPA */}
          <Reveal
            direction="right"
            delay={0.2}
            className="location-map"
          >
            <iframe
              src="https://maps.google.com/maps?ll=37.350973237217396,-6.0495466360458146&z=19&t=m&output=embed&q=37.350973237217396,-6.0495466360458146"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de SINTES Psicología - Consulta 44"
            />
          </Reveal>

        </div>


        {/* FORMULARIO DE SOLICITUD DE CITA */}
        <Reveal direction="up" delay={0.15}>
          <AppointmentRequestForm />
        </Reveal>

        {/* PIE DE SECCIÓN */}

        {/* PIE DE SECCIÓN */}
        <Reveal
          direction="none"
          delay={0.3}
          className="location-footer"
        >
          <p>SINTES Psicología · Mairena del Aljarafe</p>
        </Reveal>

      </div>
    </section>
  );
}
