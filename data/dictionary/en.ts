import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Big Rans Detailing | Premium Mobile Car Detailing in Barrow-in-Furness",
    description:
      "Premium mobile detailing, headlight restoration and paint restoration across Barrow-in-Furness and surrounding areas. Message Big Rans Detailing on Instagram to enquire.",
  },
  brand: {
    name: "Big Rans Detailing",
    shortName: "Big Rans Detailing",
    tagline: "Premium mobile detailing in Barrow-in-Furness and surrounding areas.",
  },
  nav: {
    ariaLabel: "Main",
    menuAria: "Menu",
    items: [
      { href: "#home", label: "Home" },
      { href: "#services", label: "Services" },
      { href: "#restorations", label: "Restorations" },
      { href: "#testimonials", label: "Reviews" },
      { href: "#contact", label: "Contact" },
    ],
    cta: "Get in touch",
  },
  hero: {
    headline: "More than a clean. It’s a",
    headlineEm: "transformation.",
    subcopy:
      "Premium mobile detailing, headlight restoration and paint restoration across Barrow-in-Furness and surrounding areas.",
    primaryCta: "Book your detail",
    secondaryCta: "Explore our services",
    imageCaption: "Snow foam wash in progress",
  },
  services: {
    label: "Services & pricing",
    heading: "The detail is in the difference.",
    intro: "Premium mobile care with clear packages. Final price depends on vehicle size and condition.",
    items: [
      {
        id: "mobile",
        title: "Premium mobile detailing",
        description: "Full exterior and interior detail at your location.",
        price: "£120",
        priceNote: "from",
        enquireLabel: "Enquire",
      },
      {
        id: "headlight",
        title: "Headlight restoration",
        description: "Hand-restored lenses for clearer, safer light.",
        price: "£60",
        priceNote: "per pair",
        enquireLabel: "Enquire",
      },
      {
        id: "paint",
        title: "Paint restoration",
        description: "Correction and polish to restore depth and shine.",
        price: "£180",
        priceNote: "from",
        enquireLabel: "Enquire",
      },
    ],
  },
  standard: {
    label: "The Big Rans standard",
    heading: "Every detail deserves attention.",
    body: "From the first rinse to the final wipe-down.",
    imageCaptions: ["Mustang Mach-E interior", "BMW cabin detail"],
  },
  restorations: {
    label: "The transformation",
    heading: "See the",
    headingOutline: "difference.",
    stripAria: "Restoration showcase, scroll sideways",
    items: [
      {
        slot: "r1",
        caption: "BMW 4 Series ceramic coat",
        title: "Ceramic coating",
        description: "BMW 4 Series ready for winter.",
      },
      {
        slot: "r2",
        caption: "Hyundai i20 N Line ceramic",
        title: "The Big Reset",
        description: "Six-month ceramic on an i20 N Line.",
      },
      {
        slot: "r3",
        caption: "Carpet deep clean",
        title: "Interior deep clean",
        description: "Carpets brought back to life.",
      },
      {
        slot: "r4",
        caption: "Interior vacuum detail",
        title: "The finish",
        description: "Every corner, carefully cleared.",
      },
    ],
  },
  testimonials: {
    label: "Client voices",
    heading: "Trusted by",
    headingAccent: "discerning drivers.",
    carouselAria: "Client testimonials carousel",
    prevAria: "Previous testimonial",
    nextAria: "Next testimonial",
    items: [
      {
        id: "t1",
        quote:
          "The finish on my car looked showroom-new. Quietly professional from start to finish — exactly the standard I was looking for.",
        name: "James H.",
        detail: "BMW 5 Series · Mobile detail",
      },
      {
        id: "t2",
        quote:
          "Headlights that looked permanently cloudy came back crystal clear. Careful work, honest advice, and a result that feels premium.",
        name: "Sarah M.",
        detail: "Audi A4 · Headlight restoration",
      },
      {
        id: "t3",
        quote:
          "Paint correction brought depth back I didn’t think was possible. Arrived on time, left the driveway spotless, and the car gleaming.",
        name: "Daniel R.",
        detail: "Range Rover · Paint restoration",
      },
      {
        id: "t4",
        quote:
          "Mobile detailing done properly. Interior and exterior felt curated rather than rushed — I’ll only book Big Rans from now on.",
        name: "Emily W.",
        detail: "Mercedes C-Class · Full detail",
      },
    ],
  },
  contact: {
    label: "Location & booking",
    heading: "Your next detail starts here.",
    body: "Looking for premium mobile detailing in Barrow-in-Furness? Get in touch with Big Rans Detailing to discuss your vehicle and request an enquiry.",
    location: "Barrow-in-Furness & surrounding areas",
    primaryCta: "Message us",
    secondaryCta: "Explore Instagram",
  },
  footer: {
    servicesHeading: "Services",
    servicesLinks: [
      { href: "#services", label: "Mobile detailing" },
      { href: "#services", label: "Headlight restoration" },
      { href: "#services", label: "Paint restoration" },
    ],
    findUsHeading: "Find us",
    location: "Barrow-in-Furness, UK",
    instagramHandle: "@bigrans.detailing",
    enquire: "Enquire now",
    copyright: "© 2026 Big Rans Detailing. All rights reserved.",
  },
};
