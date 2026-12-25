/**
 * Central site configuration.
 *
 * Before deploying, review:
 * - `name`: spelling confirmed by the owner as "Malek Ewila". The hero shows
 *   it in uppercase display type; the first and last name are also split
 *   apart in the hero, so keep this as exactly two words.
 * - `description`: used for the page meta description and Open Graph preview.
 * - `email`: intentionally left empty. No verified professional address was
 *   supplied, so the contact section renders a clearly marked placeholder
 *   instead of a guessed or scraped address. Set it to activate the email CTA.
 * - `url`: set NEXT_PUBLIC_SITE_URL in the deployment environment.
 */
export const site = {
  name: "Malek Ewila",
  role: "Web Developer",
  description:
    "Portfolio of Malek Ewila, a web developer who builds complete websites and web applications from scratch — frontend to backend, clear to use and well structured underneath.",
  email: null as string | null,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
