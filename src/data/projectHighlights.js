/*
 * Home page, Section 4: one detailed highlight block per ongoing project.
 * Edit the text here only; the layout builds itself from this list.
 *   stats       up to 4 big figures  { value, label }
 *   highlights  short bullet points
 *   images      first = large photo, the next two = small photos
 *
 * The figures below come from each project's own website (December 2026).
 * PENDING (Karthik): final section flow and project pointers.
 */
export const PROJECT_HIGHLIGHTS = [
  {
    id: "legacy",
    name: "The Legacy",
    location: "Manikonda, Hyderabad",
    status: "Under construction",
    intro: "A gated community of 2, 2.5 and 3 BHK homes, planned around a central courtyard.",
    stats: [
      { value: "100+", label: "Amenities" },
      { value: "2", label: "Clubhouses" },
      { value: "18.1", label: "Acres" },
      { value: "12", label: "Towers, G+22" },
    ],
    highlights: [
      "Central courtyard of more than 3 acres",
      "Two clubhouses with 1 lakh+ sft",
      "Swimming pool, kids' pool, gym and banquet hall",
      "RERA No. P02400008615",
    ],
    cta: { label: "Visit The Legacy", url: "https://thelegacey.com/" },
    images: [
      { src: "/images/ananda-legacey-hd-skyline.webp", alt: "The Legacy towers at dusk in Manikonda" },
      { src: "/images/ananda-legacey-hd-clubhouse.webp", alt: "The Legacy clubhouse" },
      { src: "/images/ananda-legacey-hd-pool.webp", alt: "The Legacy swimming pool" },
    ],
  },
  {
    id: "drizzle",
    name: "The Drizzle",
    location: "Alkapoor Township, Manikonda",
    status: "Under construction",
    intro: "Lakeside high-rise living, with open grounds and waterside parks at the heart of the community.",
    // PENDING (Karthik): total number of amenities.
    stats: [
      { value: "9.38", label: "Acres" },
      { value: "2", label: "Clubhouses" },
      { value: "6", label: "Towers" },
      { value: "16", label: "Floors" },
    ],
    highlights: [
      "Captive lake beside the community",
      "More than 3 acres of open greens",
      "2, 2.5 and 3 BHK homes of 1,375 to 3,210 sft",
      "RERA No. P02400004975",
    ],
    cta: { label: "Visit The Drizzle", url: "https://thedrizzle.in/" },
    images: [
      { src: "/images/ananda-drizzle-lake-dusk.webp", alt: "The Drizzle lakeside towers at dusk" },
      { src: "/images/ananda-drizzle-clubhouse.webp", alt: "The Drizzle clubhouse" },
      { src: "/images/ananda-drizzle-fountain.webp", alt: "The Drizzle fountain plaza" },
    ],
  },
  {
    id: "sky49",
    name: "The Sky 49",
    location: "Osman Nagar, Tellapur",
    status: "Under construction",
    intro: "Sky residences in 3 and 4 BHK, each with its own private lobby.",
    // PENDING (Karthik): land area, number of clubhouses and RERA number.
    stats: [
      { value: "G+49", label: "Floors" },
      { value: "1 Lakh+", label: "Sft of amenities" },
      { value: "3 & 4", label: "BHK homes" },
      { value: "4", label: "Residential wings" },
    ],
    highlights: [
      "Homes of 1,875 to 3,612 sft",
      "Rooftop pool, sky lounge and fitness centre",
      "Grand central courtyard",
      "About 7 minutes from Neopolis and Kokapet",
    ],
    cta: { label: "Visit The Sky 49", url: "https://thesky49tellapur.com/" },
    images: [
      { src: "/images/ananda-sky49-5.webp", alt: "The Sky 49 towers at Osman Nagar, Tellapur" },
      { src: "/images/ananda-sky49-entrance.webp", alt: "The Sky 49 entrance drop-off" },
      { src: "/images/ananda-sky49-2.webp", alt: "The Sky 49 landscaped courtyard at night" },
    ],
  },
];
