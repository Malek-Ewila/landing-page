import type { StaticImageData } from "next/image";

import greyBarnacleShot from "@/public/images/projects/grey-barnacle.webp";
import gearnestShot from "@/public/images/projects/gearnest.webp";
import maisonEtoileShot from "@/public/images/projects/maison-etoile.webp";
import portSaidArchiveShot from "@/public/images/projects/port-said-archive.webp";

export type Project = {
  slug: string;
  index: string;
  name: string;
  /** Short category label shown beside the index number. */
  kind: string;
  /** Optional honesty label, e.g. when the project is a fictional prototype. */
  note?: string;
  description: string;
  stack: readonly string[];
  url: string;
  image: StaticImageData;
  imageAlt: string;
};

/**
 * Selected independent projects. Every screenshot was captured from the live
 * deployment listed in `url`; no stock or generated imagery is used here.
 */
export const projects: readonly Project[] = [
  {
    slug: "grey-barnacle",
    index: "01",
    name: "Grey Barnacle",
    kind: "Studio website",
    description:
      "A dark, typography-led website for a fictional illustration workshop studio: the studio’s story, a workshop catalogue with individual detail pages, and a journal, tied together with scroll-driven motion.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    url: "https://grey-branacle.vercel.app/",
    image: greyBarnacleShot,
    imageAlt:
      "Grey Barnacle homepage: the headline “Draw the world differently.” in large type beside a close-up photograph of a hand drawing with a pencil.",
  },
  {
    slug: "port-said-archive",
    index: "02",
    name: "Port Said Archive",
    kind: "Cultural archive · Arabic RTL",
    description:
      "A right-to-left Arabic reading archive of Port Said’s history, organized into 14 eras from 1859–1869 to 1990–1999. It pairs an era index with a dedicated reading page for each period.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    url: "https://portsaid-archieve1.vercel.app/",
    image: portSaidArchiveShot,
    imageAlt:
      "Port Said Archive’s right-to-left Arabic homepage, with a large off-white Arabic headline set against a deep teal background.",
  },
  {
    slug: "gearnest",
    index: "03",
    name: "GearNest",
    kind: "Full-stack platform",
    description:
      "A community equipment library for shared tools. Members search the catalogue, check availability by date, request or cancel reservations, and track their status. Staff manage inventory, approve requests, and record check-outs and returns, with server-side checks that prevent double-booking.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Better Auth", "Drizzle ORM", "MySQL"],
    url: "https://gear-nest-tau.vercel.app/",
    image: gearnestShot,
    imageAlt:
      "GearNest homepage with the headline “Borrow more. Build more.” beside a grid of soft green and cream illustration tiles.",
  },
  {
    slug: "maison-etoile",
    index: "04",
    name: "Maison Étoile",
    kind: "Hotel booking platform · Demo",
    note: "Fictional hotel prototype",
    description:
      "A full-stack booking demo for a fictional 18-room boutique hotel in Garden City, Cairo. Guests check live availability and exact nightly rates, hold a room for 15 minutes, and go through a simulated checkout — no real payment is taken. A staff workspace handles front-desk operations, room assignments, rates, offers, and cancellation requests.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Better Auth", "Drizzle ORM", "MySQL"],
    url: "https://maison-toile.vercel.app/",
    image: maisonEtoileShot,
    imageAlt:
      "Maison Étoile homepage with the headline “A quiet corner of Cairo, bathed in afternoon light.” beside an arched photograph of a courtyard pool framed by greenery.",
  },
];
