export const SITE = {
  instagramUrl: "https://www.instagram.com/bigrans.detailing/",
  areaServed: "Barrow-in-Furness, UK",
  schemaType: "AutomotiveBusiness" as const,
} as const;

/** Image/video slot id -> public path */
export const IMAGE_SLOTS: Record<string, string> = {
  hero: "/assets/snowfoam-pov.mp4",
  std1: "/assets/mustang-mach-e-interior.jpg",
  std2: "/assets/bmw-interior.jpg",
  r1: "/assets/bmw-4-series-ceramic.mp4",
  r2: "/assets/hyundai-i20-ceramic.mp4",
  r3: "/assets/carpet-deep-clean.mp4",
  r4: "/assets/interior-hoover.mp4",
};
