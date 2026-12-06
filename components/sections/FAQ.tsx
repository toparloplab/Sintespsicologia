
import Reveal from "@/components/animations/Reveal";
import RevealGroup, {
  RevealItem,
} from "@/components/animations/RevealGroup";

const questions = [
  {
    question: "¿Qué especialidades trata SINTES Psicología?",
    answer:
      "SINTES Psicología cuenta con profesionales especializados en Psicología y Psicología Infantil, ofreciendo atención a adultos, niños y niñas.",
  },
  {
    question: "¿Qué servicios ofrece SINTES Psicología?",
    answer:
      "Ofrecemos Primera visita Psicología, Cita periódica adultos, Cita devolución progenitores, Cita periódica niños/as, Consulta online y Primer contacto gratuito.",
  },
  {
    question: "¿Puedo realizar mi consulta de forma online?",
    answer:
      "Sí. Puedes realizar tu consulta de forma online sin necesidad de desplazarte. Al solicitar tu cita, selecciona la opción «Consulta online» en el calendario para consultar las fechas y horas disponibles.",
  },
  {
    question: "¿Cómo puedo reservar una cita?",
    answer:
      "Puedes contactar directamente con SINTES Psicología para consultar la disponibilidad y recibir información sobre cómo reservar tu cita.",
  },
  {
    question: "¿Dónde se encuentra SINTES Psicología?",
    answer:
      "Estamos en Av. de los Descubrimientos, S/N, Ciudad Expo, Circuito II, Mairena del Aljarafe, Sevilla.",
  },
];

export default function FAQ() {
  return (
    <section className="faq-section" id="preguntas-frecuentes">
      <div className="faq-container">

        <Reveal direction="up" className="faq-intro">
          <span className="faq-label">
            PREGUNTAS FRECUENTES
          </span>

          <h2>Resolvemos tus dudas</h2>

          <p>
            Queremos que conozcas mejor nuestra forma de trabajar
            y los servicios que ofrecemos. Aquí encontrarás
            respuesta a algunas preguntas habituales.
          </p>
        </Reveal>

        <RevealGroup className="faq-list" stagger={0.12}>
          {questions.map((item) => (
            <RevealItem key={item.question}>
              <details className="faq-item">
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-icon">+</span>
                </summary>

                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>

      </div>
    </section>
  );
}
