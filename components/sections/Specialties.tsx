import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function Specialties() {
  
return (
  <section className="content-section specialties" id="especialidades">
    <div className="section-container">

      <Reveal direction="left" className="section-image">
        <Image
          src="/images/specialties.jpg"
          alt="Espacio de atención psicológica"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </Reveal>

      <Reveal direction="up" delay={0.2} className="section-content">
        <span className="section-label">
          NUESTRAS ESPECIALIDADES
        </span>

        <h2>Un acompañamiento adaptado a cada persona</h2>

        <p>
          En SINTES Psicología contamos con un equipo de profesionales
          en Mairena del Aljarafe especializado en diferentes áreas
          de la psicología.
        </p>

        <div className="specialty-list">
          <div>
            <h3>Psicología</h3>
            <p>
              Atención psicológica para acompañarte en tu bienestar
              emocional.
            </p>
          </div>

          <div>
            <h3>Psicología Infantil</h3>
            <p>
              Atención psicológica especializada en niños y niñas,
              con acompañamiento a sus familias.
            </p>
          </div>
        </div>
      </Reveal>

    </div>
  </section>
);

}