
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function OnlineConsultation() {
  return (
    <section
      className="content-section online-consultation"
      id="consulta-online"
    >
      <div className="section-container">

        <Reveal direction="left" className="section-image">
          <Image
            src="/images/online-consultation.jpg"
            alt="Consulta psicológica mediante videollamada"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>

        <Reveal direction="up" delay={0.2} className="section-content">
          <span className="section-label">
            CONSULTA ONLINE
          </span>

          <h2>Atención psicológica estés donde estés</h2>

          <p>
            Si no puedes desplazarte hasta nuestro centro, también
            puedes realizar tu consulta de forma remota.
          </p>

          <p>
            Al solicitar tu cita, selecciona la opción
            <strong> Consulta online </strong>
            en el calendario para consultar las fechas y horas disponibles.
          </p>

          <Reveal delay={0.3}>
            <a href="#citas" className="section-button">
              Más información
            </a>
          </Reveal>
        </Reveal>

      </div>
    </section>
  );
}
