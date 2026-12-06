
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SINTES Psicología | Psicología en Mairena del Aljarafe",
  description:
    "SINTES Psicología en Mairena del Aljarafe. Atención psicológica para adultos y niños/as, psicología infantil y consultas online. Conoce nuestros servicios.",
  applicationName: "SINTES Psicología",
  openGraph: {
    title: "SINTES Psicología | Mairena del Aljarafe",
    description:
      "Un espacio para comprenderte, cuidarte y avanzar. Atención psicológica para adultos y niños/as.",
    locale: "es_ES",
    type: "website",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SINTES Psicología",
  description:
    "Centro de psicología con dos profesionales. Atención psicológica para adultos y niños/as en Mairena del Aljarafe y consulta online.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Av. de los Descubrimientos, S/N, Ciudad Expo, Circuito II",
    addressLocality: "Mairena del Aljarafe",
    addressRegion: "Sevilla",
    addressCountry: "ES",
    telephone: "+34 622 76 52 31",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 37.350973237217396,
    longitude: -6.0495466360458146,
  },
  knowsAbout: [
    "Psicología",
    "Psicología infantil",
    "Atención psicológica para adultos",
    "Consulta psicológica online",
  ],
};



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
