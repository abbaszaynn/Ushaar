import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ushar | Pure from the peaks",
    short_name: "Ushar",
    description: "Dry fruits from Gilgit-Baltistan, hand-packed in Gilgit.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4E9D8",
    theme_color: "#4A2E1D",
    lang: "en-PK",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
