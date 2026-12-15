
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generar archivos estáticos para Cloudflare Pages
  output: "export",

  // Desactivar la optimización de imágenes del servidor
  images: {
    unoptimized: true,
  },

  // Mantener la configuración existente de Tailwind CSS 4
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
