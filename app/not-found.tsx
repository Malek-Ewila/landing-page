import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" className="container-page flex min-h-screen flex-col items-start justify-center py-20">
      <p className="eyebrow text-muted">
        <span className="text-leaf">404</span>
        <span aria-hidden="true" className="mx-2 text-navy/35">
          /
        </span>
        Page not found
      </p>
      <h1 className="mt-5 font-display text-[clamp(2.8rem,7vw,4.6rem)] leading-[0.95] tracking-[0.01em] text-navy">
        This page isn&rsquo;t <span className="text-leaf">here.</span>
      </h1>
      <p className="mt-6 max-w-[30rem] text-[1.05rem] leading-[1.7] text-muted">
        The address may be mistyped, or the page may have moved. Everything about my work lives
        on one page.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex h-12 items-center rounded-[7px] bg-navy px-6 text-[13px] font-semibold tracking-[0.14em] text-paper uppercase transition-colors duration-200 hover:bg-navy-deep"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
