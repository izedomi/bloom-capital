// Site content. Values in [BRACKETS] are placeholders to replace before launch.

export type Sector = "Mini-grids" | "Agriculture";

export type Photo = { src: string; label: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  place: string;
  sector: Sector;
  tag: string;
  energy: string;
  summary: string;
  term: string;
  size: string;
  pct: number;
  image: string;
  tint: string;
  impactLabel: string;
  photos: Photo[];
};

const kanoPhotos: Photo[] = [
  { src: "/images/kano-minigrid.jpg", label: "Mini-grid overview", caption: "The solar mini-grid building and array on site" },
  { src: "/images/solar-array.jpg", label: "Solar array", caption: "Rows of panels across the site" },
  { src: "/images/battery-bank.jpg", label: "Battery bank", caption: "Battery storage for evening trading" },
  { src: "/images/installation-team.jpg", label: "Installation team", caption: "Fixing panels in place" },
  { src: "/images/kano-market.jpg", label: "Kano market", caption: "Traders at the market the mini-grid serves" },
  { src: "/images/inverters.jpg", label: "Inverters", caption: "Inverter and storage system" },
  { src: "/images/site-survey.jpg", label: "Site survey", caption: "Safety checks during the site survey" },
  { src: "/images/mounting.jpg", label: "Mounting", caption: "Mounting panels on the roof" },
  { src: "/images/wiring.jpg", label: "Wiring", caption: "Junction boxes and cabling" },
  { src: "/images/smart-meters.jpg", label: "Smart meters", caption: "Meters for connected shops" },
  { src: "/images/battery-fitting.jpg", label: "Battery fitting", caption: "Fitting a battery module" },
  { src: "/images/trader.jpg", label: "Traders", caption: "A trader at the market" },
];

// Projects other than Kano lead with their own photo, then show installation photos.
const installPhotos = kanoPhotos.filter((p) =>
  ["Solar array", "Installation team", "Inverters", "Site survey"].includes(p.label),
);
const withCover = (src: string, label: string, caption: string): Photo[] => [
  { src, label, caption },
  ...installPhotos,
];

export const projects: Project[] = [
  {
    slug: "kano-market-solar-mini-grid",
    name: "Kano market solar mini-grid",
    place: "Kano, Kano",
    sector: "Mini-grids",
    tag: "Solar mini-grid · Commerce",
    energy: "Solar mini-grid + storage",
    summary: "80 kW solar mini-grid with battery storage",
    term: "18 months",
    size: "80 kW",
    pct: 68,
    image: "/images/kano-minigrid.jpg",
    tint: "#F3D9C4",
    impactLabel: "shops connected",
    photos: kanoPhotos,
  },
  {
    slug: "kaduna-farm-solar-irrigation",
    name: "Kaduna farm solar irrigation",
    place: "Kaduna, Kaduna",
    sector: "Agriculture",
    tag: "Solar · Agriculture",
    energy: "Solar irrigation pumps",
    summary: "30 kW solar system powering irrigation pumps",
    term: "12 months",
    size: "30 kW",
    pct: 41,
    image: "/images/kaduna-farm.jpg",
    tint: "#CFE3D6",
    impactLabel: "hectares irrigated",
    photos: withCover("/images/kaduna-farm.jpg", "Farm overview", "Farmers at work on the Kaduna site"),
  },
  {
    slug: "oyo-village-solar-mini-grid",
    name: "Oyo village solar mini-grid",
    place: "Oyo, Oyo",
    sector: "Mini-grids",
    tag: "Solar mini-grid · Community",
    energy: "Solar mini-grid + storage",
    summary: "60 kW community solar mini-grid",
    term: "24 months",
    size: "60 kW",
    pct: 85,
    image: "/images/oyo-village.jpg",
    tint: "#D9E2EE",
    impactLabel: "homes connected",
    photos: withCover("/images/oyo-village.jpg", "Mini-grid overview", "The community solar array"),
  },
  {
    slug: "benue-solar-cold-storage",
    name: "Benue solar cold storage",
    place: "Makurdi, Benue",
    sector: "Agriculture",
    tag: "Solar · Agriculture",
    energy: "Solar cold storage",
    summary: "40 kW solar-powered cold room for fresh produce",
    term: "18 months",
    size: "40 kW",
    pct: 22,
    image: "/images/benue-cold-storage.jpg",
    tint: "#E3E8D2",
    impactLabel: "tonnes of produce kept fresh a year",
    photos: withCover("/images/benue-cold-storage.jpg", "Fresh produce", "Produce the cold room will keep fresh"),
  },
  {
    slug: "ogun-poultry-farm-solar",
    name: "Ogun poultry farm solar",
    place: "Abeokuta, Ogun",
    sector: "Agriculture",
    tag: "Solar · Agriculture",
    energy: "Rooftop solar + storage",
    summary: "25 kW solar system for a poultry farm",
    term: "12 months",
    size: "25 kW",
    pct: 100,
    image: "/images/ogun-poultry.jpg",
    tint: "#F8DFA3",
    impactLabel: "birds housed with reliable power",
    photos: withCover("/images/ogun-poultry.jpg", "Solar array", "The farm's ground-mounted array"),
  },
  {
    slug: "niger-rice-mill-solar-mini-grid",
    name: "Niger rice mill solar mini-grid",
    place: "Bida, Niger",
    sector: "Mini-grids",
    tag: "Solar mini-grid · Agro-processing",
    energy: "Solar mini-grid + storage",
    summary: "100 kW solar mini-grid for a rice mill",
    term: "24 months",
    size: "100 kW",
    pct: 57,
    image: "/images/niger-rice-mill.jpg",
    tint: "#CFE3D6",
    impactLabel: "tonnes of rice milled a month",
    photos: withCover("/images/niger-rice-mill.jpg", "Site overview", "The land around the rice mill"),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type Testimonial = {
  variant: "cream" | "gold";
  quote: string;
  person: string;
  role: string;
  tag: string;
  photo?: string;
};

export type FaqGroup = { title: string; items: { q: string; a: string }[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "Getting started",
    items: [
      { q: "Who can invest?", a: "[Eligibility: age, residency and identity checks.]" },
      { q: "How much do I need to start?", a: "[Minimum investment amount.]" },
      { q: "How do I verify my account?", a: "[Documents needed, such as BVN or NIN, and how long it takes.]" },
      { q: "Can I invest from the app?", a: "Yes. Bloom is on Google Play and the App Store, and you can also invest on the website." },
    ],
  },
  {
    title: "Returns and payouts",
    items: [
      { q: "How are returns calculated?", a: "[How each project sets its rate and how returns are worked out.]" },
      { q: "When do I get paid?", a: "[Payout schedule.]" },
      { q: "Are there fees?", a: "[Fees, if any.]" },
      { q: "Do I pay tax on returns?", a: "[Tax treatment.]" },
    ],
  },
  {
    title: "Risk and safety",
    items: [
      { q: "Are returns guaranteed?", a: "No. Returns are not guaranteed and you could lose some or all of the money you invest." },
      { q: "What if a project repays late?", a: "[How late or missed repayments are handled.]" },
      { q: "Is Bloom regulated?", a: "[Regulator and licence details.]" },
      { q: "Can I withdraw early?", a: "[Early exit rules.]" },
    ],
  },
  {
    title: "For businesses",
    items: [
      { q: "Which energy types do you fund?", a: "Solar, wind, biogas, small hydro, mini-grids and battery storage." },
      { q: "Who can apply?", a: "[Eligibility for businesses, institutions and communities.]" },
      { q: "How long does approval take?", a: "[Typical decision time.]" },
      { q: "How does repayment work?", a: "[Instalment schedule and terms.]" },
    ],
  },
  {
    title: "Account and security",
    items: [
      { q: "How is my data protected?", a: "[Data protection approach.]" },
      { q: "How do I reset my password?", a: "[Steps to reset a password.]" },
    ],
  },
];

export const contact = {
  phone: "+234 908 890 7679",
  email: "[hello@bloomcapital.ng]",
};
