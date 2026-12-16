
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const WHATSAPP_NUMBER = "34622765231";

export default function AppointmentRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const availability = String(formData.get("availability") ?? "").trim();

    const message = [
      "Hola, me gustaría solicitar una cita en SINTES Psicología.",
      `Nombre: ${name}`,
      `Teléfono: ${phone}`,
      availability ? `Preferencia de horario: ${availability}` : "",
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <section className="appointment-form-section" id="formulario-cita">
      <div className="appointment-form-intro">
        <span className="location-subtitle">PRIMER CONTACTO</span>
        <h3>Solicita una cita</h3>
        <p>
          Déjanos tus datos y prepararemos un mensaje para contactar contigo
          por WhatsApp y concretar una cita.
        </p>
      </div>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <div className="appointment-form-fields">
          <label>
            Nombre
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
            />
          </label>

          <label>
            Teléfono
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={30}
            />
          </label>

          <label className="appointment-form-full">
            ¿Qué horario te viene mejor? <span>(opcional)</span>
            <select name="availability" defaultValue="">
              <option value="">Sin preferencia</option>
              <option value="Mañanas">Mañanas</option>
              <option value="Tardes">Tardes</option>
              <option value="Indiferente">Indiferente</option>
            </select>
          </label>
        </div>

        <button className="appointment-form-submit" type="submit">
          {submitted ? "Volver a solicitar cita" : "Enviar solicitud por WhatsApp"}
        </button>

        <p className="appointment-form-note">
          Al pulsar el botón se abrirá WhatsApp con el mensaje preparado;
          no se guardan los datos en esta web. No incluyas información clínica
          o sensible.
        </p>
      </form>
    </section>
  );
}
