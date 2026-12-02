
import Image from "next/image";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logotipo */}
        <a href="/" className="logo">
          <Image
            src="/assets/logo.jpg"
            alt="SINTES Psicología"
            width={110}
            height={99}
            priority
          />
        </a>

        {/* Menú de navegación */}
        <nav className="main-navigation">
          <a href="/">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>

        {/* Botón de cita */}
        <a href="#contacto" className="header-button">
          Solicitar cita
        </a>

      </div>
    </header>
  );
}
