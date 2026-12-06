
import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function Hero() {
  
return (
  <section className="hero" id="inicio">
    <div className="hero-container">

      <Reveal direction="up" className="hero-content">
        <span className="hero-label">
          SINTES PSICOLOGÍA · MAIRENA DEL ALJARAFE
        </span>

        <h1>
          Un espacio para comprenderte, cuidarte y avanzar.
        </h1>

        <p>
          En SINTES Psicología te ofrecemos un espacio de
          atención y acompañamiento psicológico para adultos
          y niños/as, desde la cercanía, la escucha y el respeto.
        </p>

        <p className="hero-description">
          Atención presencial y consulta online para acompañarte
          en tu bienestar emocional.
        </p>

        <div className="hero-actions">
          <a href="#servicios" className="hero-link">
            Conoce nuestros servicios
            <span className="hero-link-arrow">→</span>
          </a>
        </div>
      </Reveal>

      <Reveal direction="right" delay={0.2} className="hero-image">
        <Image
          src="/images/hero-psicologia.jpg"
          alt="Espacio acogedor de atención psicológica en SINTES"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </Reveal>

    </div>
  </section>
);

}
