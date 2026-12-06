
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function Appointment() {
  return (
    <section className="content-section appointment" id="citas">
      <div className="section-container">

        <Reveal direction="up" className="section-content">
          <span className="section-label">
            PRIMER PASO
          </span>

          <h2>Empezar puede ser más sencillo de lo que imaginas</h2>

          <p>
            Si quieres conocer mejor nuestros servicios o consultar
            la disponibilidad de citas, contacta directamente con
            SINTES Psicología.
          </p>

          <p>
            También puedes comenzar con un primer contacto gratuito
            para informarte sobre la atención que ofrecemos.
          </p>

          <Reveal delay={0.3}>
            <a href="#contacto" className="section-button">
              Contactar con SINTES
            </a>
          </Reveal>
        </Reveal>

        <Reveal direction="right" delay={0.2} className="section-image">
          <Image
            src="/images/appointment.jpg"
            alt="Ambiente acogedor de una consulta de psicología"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>

      </div>
    </section>
  );
}
