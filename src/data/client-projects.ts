/** What ASHER has done for each client, shown on /proyectos. */
export interface ClientProject {
  id: string;
  name: string;
  /** Short line with the areas ASHER worked on. */
  areas: string;
  logo: string;
  /** Compact mark for the small overview card, when the full logo would be too small to read. */
  mark?: string;
  /** Services delivered. */
  services: string[];
  summary: string;
  /** Where "see the service" points. */
  href: string;
  /** Button text, when the link isn't a service page. */
  linkLabel?: string;
  /** Brand colours, used as the palette dots. */
  colors: string[];
  /** Sticky-card background on the parallax block. */
  background: string;
  tone: "dark" | "light";
  /** Accent for the block-reveal animation on the copy. */
  accent: string;
}

export const clientProjects: ClientProject[] = [
  {
    id: "barak-maniquies",
    name: "Barak Maniquíes",
    areas: "Branding · Marketing · Digital Web",
    logo: "/marcas/barak-logo.webp",
    mark: "/marcas/barak-isotipo.webp",
    services: ["Rebranding", "Marketing", "Manejo de ads", "Digital Web"],
    summary:
      "Renovamos la marca de Barak Maniquíes con un rebranding completo: logo, colores y manual. Ese trabajo de branding y marketing la llevó a trabajar con expertos en moda, y ahora también tiene su nueva página web con catálogo y pedidos en línea.",
    href: "https://www.barakmaniquies.com/",
    linkLabel: "Ver su página",
    // From BARAK's brand book v0.4: Aubergine, Limestone, Champagne, Espresso.
    colors: ["#411930", "#e7d9cd", "#ba9362", "#2e1b1c"],
    background: "#411930",
    tone: "dark",
    accent: "#411930",
  },
  {
    id: "grupo-velez",
    name: "Grupo Vélez",
    areas: "Legal · Branding",
    logo: "/marcas/velezguev.webp",
    services: ["Legal", "Branding"],
    summary:
      "Con Grupo Vélez trabajamos la parte legal y su marca, para que su presencia se vea tan sólida como su trabajo.",
    href: "/servicios/legal",
    // Sampled from the real logo: navy circle, white type — already the closest match we had.
    colors: ["#0b1956", "#060e2e", "#ffffff"],
    background: "linear-gradient(150deg, #14226b 0%, #0b1956 55%, #060e2e 100%)",
    tone: "dark",
    accent: "#0b1956",
  },
  {
    id: "social-padel-club",
    name: "Social Padel Club",
    areas: "Landing page",
    logo: "/marcas/spc.webp",
    services: ["Landing page", "Digital Web"],
    summary:
      "Diseñamos y desarrollamos la landing page de Social Padel Club.",
    href: "https://padel-club-landing-phi.vercel.app/",
    // Sampled from the real logo: hot pink circle, white type — no third hue in the mark itself.
    colors: ["#e8037b", "#8c0350", "#ffffff"],
    background: "linear-gradient(150deg, #ff4fb0 0%, #e8037b 55%, #8c0350 100%)",
    tone: "dark",
    accent: "#e8037b",
  },
];
