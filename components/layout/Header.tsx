
"use client";

import { useState } from "react";
import Image from "next/image";

const navigationLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#profesional", label: "Conoce a Patricia" },
  { href: "#servicios", label: "Servicios" },
  { href: "#consulta-online", label: "Consulta online" },
  { href: "#preguntas-frecuentes", label: "Preguntas frecuentes" },
  { href: "#citas", label: "Citas" },
  { href: "#contacto", label: "Localización" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">

        <a
          href="#inicio"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/assets/logo.jpg"
            alt="SINTES Psicología"
            width={110}
            height={99}
            priority
          />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-navigation"
          className={`main-navigation ${menuOpen ? "is-open" : ""}`}
        >
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
}
