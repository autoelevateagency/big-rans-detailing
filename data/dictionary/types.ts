export type Locale = "EN" | "UR";

export type NavItem = {
  href: string;
  label: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  price: string;
  priceNote?: string;
  enquireLabel: string;
};

export type RestorationItem = {
  slot: string;
  caption: string;
  title: string;
  description: string;
};

export type TestimonialItem = {
  id: string;
  quote: string;
  name: string;
  detail: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    shortName: string;
    tagline: string;
  };
  nav: {
    ariaLabel: string;
    menuAria: string;
    items: NavItem[];
    cta: string;
  };
  hero: {
    headline: string;
    headlineEm: string;
    subcopy: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
  };
  services: {
    label: string;
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  standard: {
    label: string;
    heading: string;
    body: string;
    imageCaptions: [string, string];
  };
  restorations: {
    label: string;
    heading: string;
    headingOutline: string;
    stripAria: string;
    items: RestorationItem[];
  };
  testimonials: {
    label: string;
    heading: string;
    headingAccent: string;
    carouselAria: string;
    prevAria: string;
    nextAria: string;
    items: TestimonialItem[];
  };
  contact: {
    label: string;
    heading: string;
    body: string;
    location: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    servicesHeading: string;
    servicesLinks: NavItem[];
    findUsHeading: string;
    location: string;
    instagramHandle: string;
    enquire: string;
    copyright: string;
  };
};
