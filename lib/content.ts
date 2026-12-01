// Editorial content for the sections below the product page's ambient film.
// All copy here is a first draft — edit freely. Replace with a CMS later.

/** Ambient film on the product page, used when the product has no `video` of its own.
 *  `zoom` scales the video up to crop black bars baked into the footage. */
export const productFilm = { video: "/videos/hero-1.webm", zoom: 1.06 };

export type Pillar = {
  title: string;
  body: string;
  link?: { label: string; href: string };
  /** Image shown in the centre column while this pillar is active (file in /public). */
  image: { src: string; alt: string };
};

/** Philosophy, Craft and Biodiversity: one section, the arrows step through them. Draft copy. */
export const pillars: Pillar[] = [
  {
    title: "Philosophy",
    body: "We make perfume the way you keep a letter: to hold on to a place, a season, a person. Each scent starts as a memory, not a brief, and is finished only when it feels like coming home.",
    image: { src: "/productRailImages/m1.png", alt: "Mare eau de parfum" },
  },
  {
    title: "Craft",
    body: "Every formula is blended, macerated and filled in small batches at our atelier. Materials rest for weeks before bottling, and each batch is checked by nose before it leaves us.",
    image: { src: "/images/670529106_18403306105147788_732066646012315985_n.jpg", alt: "Mithrak atelier" },
  },
  {
    title: "Biodiversity",
    body: "We buy flowers, woods and resins from growers who farm without clearing wild land, and we want every bottle to give something back to the places our ingredients come from.",
    link: { label: "Learn more", href: "/about" },
    image: { src: "/textures/mare-mist-wide.webp", alt: "Misty forest canopy" },
  },
];

export type Review = {
  id: string;
  name: string;
  date: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  verified?: boolean;
};

/**
 * SAMPLE REVIEWS — placeholders for layout only. They are not from real customers.
 * Replace with real reviews (e.g. from Judge.me or Shopify) before the site goes live,
 * keyed by product slug. Products without an entry show `sampleReviews`.
 */
export const sampleReviews: Review[] = [
  {
    id: "s1",
    name: "Sample reviewer",
    date: "2026-11-12",
    rating: 5,
    title: "Placeholder review title",
    body: "Placeholder text for a customer review. Replace with a real review before launch.",
    verified: true,
  },
  {
    id: "s2",
    name: "Sample reviewer",
    date: "2026-11-03",
    rating: 5,
    title: "Placeholder review title",
    body: "Placeholder text for a longer customer review, to check how the card wraps over a few lines of text. Replace with a real review before launch.",
    verified: true,
  },
  {
    id: "s3",
    name: "Sample reviewer",
    date: "2026-10-21",
    rating: 4,
    title: "Placeholder review title",
    body: "Placeholder text for a customer review. Replace with a real review before launch.",
  },
  {
    id: "s4",
    name: "Sample reviewer",
    date: "2026-10-09",
    rating: 5,
    title: "Placeholder review title",
    body: "Placeholder text for a customer review. Replace with a real review before launch.",
    verified: true,
  },
  {
    id: "s5",
    name: "Sample reviewer",
    date: "2026-09-30",
    rating: 3,
    title: "Placeholder review title",
    body: "Placeholder text for a customer review. Replace with a real review before launch.",
  },
  {
    id: "s6",
    name: "Sample reviewer",
    date: "2026-09-14",
    rating: 4,
    title: "Placeholder review title",
    body: "Placeholder text for a customer review. Replace with a real review before launch.",
    verified: true,
  },
];

export const reviewsBySlug: Record<string, Review[]> = {};

export function getReviews(slug: string) {
  return reviewsBySlug[slug] ?? sampleReviews;
}
