
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";
import RevealGroup, {
  RevealItem,
} from "@/components/animations/RevealGroup";

const services = [
  "Primera visita Psicología",
  "Cita periódica adultos",
  "Cita devolución progenitores",
  "Cita periódica niños/as",
  "Consulta online",
  "Primer contacto gratuito",
];

export default function Services() {
  return (
    <section className="content-section services" id="servicios">
      <div className="section-container">

        <Reveal direction="up" className="section-content">
          <span className="section-label">
            NUESTROS SERVICIOS
          </span>

          <h2>Un servicio adaptado a tus necesidades</h2>

          <p>
            En SINTES Psicología ofrecemos diferentes modalidades
            de atención para acompañarte durante el proceso.
          </p>

          <RevealGroup className="services-list" stagger={0.15}>
            {services.map((service) => (
              <RevealItem
                key={service}
                className="service-item"
              >
                <span className="service-check">✓</span>
                {service}
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.3}>
            <a href="#citas" className="section-button">
              Solicitar información
            </a>
          </Reveal>
        </Reveal>

        <Reveal direction="right" delay={0.2} className="section-image">
          <Image
            src="/images/services.jpg"
            alt="Consulta de atención psicológica"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>

      </div>
    </section>
  );
}
