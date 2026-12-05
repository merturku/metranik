import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Metranik — Mühendislik Hesap Platformu",
    short_name: "Metranik",
    description: "Mekanik, elektrik, inşaat ve ev hesapları; internetsiz de çalışır.",
    start_url: "/uygulama",
    scope: "/",
    display: "standalone",
    background_color: "#0a2342",
    theme_color: "#0a2342",
    lang: "tr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
