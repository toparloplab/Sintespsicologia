
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function Professional() {
  return (
    <section className="professional-section" id="profesional">
      <div className="professional-container">

        <Reveal direction="left" className="professional-image">
          <Image
            src="/images/patricia-padilla.jpg"
            alt="Patricia Padilla, Psicóloga General Sanitaria"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </Reveal>

        <Reveal direction="up" delay={0.2} className="professional-content">

          <span className="professional-label">
            DETRÁS DE SINTES
          </span>

          <h2>Hola, soy Patricia.</h2>

          <h3>Patricia Padilla</h3>

          <p className="professional-role">
            Psicóloga General Sanitaria
          </p>

          <p className="professional-intro">
            Acompaño a adultos, adolescentes y niños en sus
            procesos de bienestar emocional, desde un espacio
            seguro, cercano y libre de juicios.
          </p>

          <p>
            Trabajo desde un enfoque integrador, con especial
            atención a la terapia EMDR, el trauma y el apego.
            Cada proceso se adapta a la historia y al ritmo
            de cada persona.
          </p>

          <details className="professional-more">
            <summary>
              Conoce más sobre mí
              <span className="professional-more-icon">+</span>
            </summary>

            <div className="professional-details">

              <p>
                Mi prioridad es que puedas sentirte escuchado/a
                y respetado/a desde el primer día. Juntos
                exploraremos qué necesitas y encontraremos
                el camino terapéutico más adecuado para ti.
              </p>

              <p>
                Atiendo de forma presencial en nuestro centro
                de Mairena del Aljarafe y también mediante
                terapia online, manteniendo la misma cercanía
                y confidencialidad.
              </p>

              <h4>Mi formación</h4>

              <ul>
                <li>Licenciada en Psicología por la Universidad de Sevilla.</li>
                <li>Máster en Psicología General Sanitaria.</li>
                <li>Formación EMDR de nivel I y II en adultos.</li>
                <li>Formación EMDR de nivel I y II en niños y adolescentes.</li>
              </ul>

              <h4>Especialización y acreditaciones</h4>

              <p>
                Especializada en trauma y apego.
                Miembro de EMDR España.
              </p>

              <p className="professional-credentials">
                Col. Nº AN12995 · EMDR España Nº SC6111
              </p>

              <p className="professional-closing">
                Estaré encantada de acompañarte en tu proceso.
              </p>

            </div>
          </details>

        </Reveal>
      </div>
    </section>
  );
}
