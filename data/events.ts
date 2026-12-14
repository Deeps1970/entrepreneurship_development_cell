export type EDCEvent = {
  id: string;
  title: string;
  brandTitle: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  coverImage: string;
  gallery: string[];
  externalUrl: string;
};

export const events: EDCEvent[] = [
  {
    id: "venturefest-2026",
    title: "Venturefest 2026",
    brandTitle: "VENTUREFEST'26",
    subtitle: "Root to Shoot",
    category: "Flagship Event",
    year: "2026",
    description:
      "Venturefest 2026: Root to Shoot is EDC SRM Vadapalani's flagship entrepreneurship event.",
    coverImage: "/branding/venturefest-2026-transparent.png",
    // Add confirmed event photographs here when they are available.
    gallery: [],
    externalUrl: "https://venturefest.vercel.app/",
  },
];
