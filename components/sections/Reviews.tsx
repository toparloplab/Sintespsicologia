
"use client";

import { useRef } from "react";

const reviews = [
  {
    id: 1,
    text: "Llevo meses con Patricia y me encanta su profesionalidad,su delicadeza...veo los avances que vamos consiguiendo juntas,me siento muy cómoda en sus terapias y para mi sea ha convertido en una persona importante en mi vida.\n\nLa recomiendo 100% porque a mi me está ayudando mucho en todo mi proceso,gracias Patri por ser como eres y doy gracias por tenerte como terapeuta.",
  },
  {
    id: 2,
    text: "Mi experiencia con Patricia ha sido muy positiva. Me ha ayudado a conocerme mejor, crecer personalmente y mejorar mis relaciones con las personas de mi entorno. Es una profesional muy cercana que te acompaña muy bien en el proceso. Muy recomendable.",
  },
  {
    id: 3,
    text: "Me he sentido muy cuidada y acompañada en mi proceso, un trato genial y profesional. 😊😊",
  },
  {
    id: 4,
    text: "Patricia es una gran profesional. Muy cercana y amable. Y destaco de ella la forma de trabajar, dando herramientas y pautas para avanzar en los procesos personales.",
  },
  {
    id: 5,
    text: "Muy profesional, seriedad y formalidad trato muy agradable.",
  },
];

function GoogleLogo() {
  return (
    <span className="google-logo" aria-label="Google">
      <span>G</span>
      <span>o</span>
      <span>o</span>
      <span>g</span>
      <span>l</span>
      <span>e</span>
    </span>
  );
}

export default function Reviews() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  function scrollReviews(direction: "left" | "right") {
    const container = scrollContainerRef.current;

    if (!container) return;

    container.scrollBy({
      left:
        direction === "right"
          ? container.clientWidth * 0.75
          : -container.clientWidth * 0.75,
      behavior: "smooth",
    });
  }

  return (
    <section className="reviews-section" id="opiniones">
      <div className="reviews-container">

        <div className="reviews-header">
          <span className="reviews-label">OPINIONES</span>

          <h2>La confianza de quienes nos conocen</h2>

          <p>
            Las experiencias y opiniones compartidas
            por quienes han confiado en SINTES Psicología.
          </p>

          <div className="reviews-rating">
            <strong>5,0</strong>
            <span className="reviews-stars">★★★★★</span>
          </div>

          <div className="reviews-count">
            5 reseñas en <GoogleLogo />
          </div>
        </div>

        <div
          className="reviews-track-wrapper"
          ref={scrollContainerRef}
          onWheel={(event) => {
            if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
              event.preventDefault();
              event.currentTarget.scrollLeft += event.deltaY;
            }
          }}
        >
          <div className="reviews-track">
            {reviews.map((review) => (
              <article
                className="reviews-card"
                key={review.id}
              >
                <div className="reviews-card-header">
                  <GoogleLogo />
                  <span className="reviews-card-source">
                    Reseña de Google
                  </span>
                </div>

                <div
                  className="reviews-card-stars"
                  aria-label="5 de 5 estrellas"
                >
                  ★★★★★
                </div>

                <p className="reviews-card-text">
                  {review.text}
                </p>

                <div className="reviews-card-footer">
                  Usuario de Google
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reviews-navigation">

          <button
            type="button"
            onClick={() => scrollReviews("left")}
            aria-label="Ver reseñas anteriores"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div
            className="reviews-navigation-indicator"
            aria-hidden="true"
          >
            <span className="indicator-bar" />
            <span className="indicator-dot" />
            <span className="indicator-dot" />
          </div>

          <button
            type="button"
            onClick={() => scrollReviews("right")}
            aria-label="Ver más reseñas"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

        </div>

        <div className="reviews-source">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar opiniones en Google ↗
          </a>
        </div>

      </div>
    </section>
  );
}
