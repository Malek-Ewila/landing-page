import Image from "next/image";

import profilePhoto from "@/public/images/profile.webp";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/icons";
import { site } from "@/lib/site";

/*
 * Single continuous open hand-drawn oval (exact arc length: 2215.09 units in
 * 1000 × 320 viewBox space). Starts near the top-right-center at (592, 24),
 * sweeps counter-clockwise around the entire name with slight organic
 * asymmetry, and lifts off just past the start at (558, 36). Rendered as a
 * pure SVG stroke (no fills, no masks) with rounded caps and joins; the
 * draw-on animation lives in globals.css (`.scribble-path`).
 */
const scribbleOvalPath =
  "M 592 24 C 452.1 19.8, 378.6 14.6, 240 34 C 111.3 52, 19.3 84.1, 16 166 C 12.7 247.9, 93.3 268.5, 210 286 C 363.3 309, 375 305.6, 535 304 C 695 302.4, 714.7 306.7, 840 272 C 938.3 244.8, 987.3 231.9, 984 150 C 980.8 70.1, 928.4 59.2, 835 42 C 721.9 21.2, 662.9 31.8, 558 36";

function ScribbleOval() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-[0.24em] -left-[0.24em] -z-10 h-[calc(100%+0.48em)] w-[calc(100%+0.48em)] text-leaf"
    >
      <path
        d={scribbleOvalPath}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="scribble-path"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="container-page grid items-center gap-14 pt-12 pb-16 md:pt-16 md:pb-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="enter text-[1.05rem] leading-[1.5] text-muted">Hi, my name is</p>

          {/*
           * The scribble oval overshoots the heading box vertically (that is
           * part of its hand-drawn character), so the margins around the h1
           * are sized in em to keep clear of the intro line above and the
           * tagline below at every font size.
           */}
          <h1
            id="hero-title"
            className="enter enter-1 mt-[0.45em] mb-0 font-display text-[clamp(3.4rem,10.5vw,7.9rem)] leading-[0.92] tracking-[0.01em] text-navy"
          >
            <span className="relative inline-block">
              {site.name}
              <ScribbleOval />
            </span>
          </h1>
            
          <p className="enter enter-3 mt-6 max-w-[31rem] text-[1.05rem] leading-[1.65] text-muted md:text-[1.1rem]">
            I&rsquo;m a web developer. I take websites and web applications from

            <span className="mt-[0.5em] block font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-none tracking-[0.02em] text-navy">
              SCRATCH TO IMPACT<span className="text-leaf">.</span>
            </span>
          </p>

          <div className="enter enter-4 mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2.5 rounded-[7px] bg-navy px-6 text-[13px] font-semibold tracking-[0.14em] text-paper uppercase transition-colors duration-200 hover:bg-navy-deep"
            >
              View projects
              <ArrowDownIcon className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-2 rounded-[6px] px-1 text-[13px] font-semibold tracking-[0.14em] text-navy uppercase underline decoration-navy/30 decoration-1 underline-offset-[7px] transition-colors duration-200 hover:decoration-navy"
            >
              Get in touch
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="enter enter-2 lg:col-span-5 lg:pl-6">
          <figure className="relative mx-auto w-full max-w-[440px] lg:mr-0 lg:ml-auto">
            {/* A single flat colour plane from the photograph's blue, offset behind the portrait. */}
            <div
              aria-hidden="true"
              className="absolute top-14 -right-4 -bottom-4 left-12 rounded-[8px] bg-cloud sm:-right-5 sm:-bottom-5"
            />
            <div className="relative overflow-hidden rounded-[8px] bg-mist ring-1 ring-navy/10">
              <Image
                src={profilePhoto}
                alt="Portrait of Malek Ewila in a dark cap, light blue T-shirt, and backpack, with sunlit green foliage behind him."
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 440px, (min-width: 480px) 440px, 88vw"
                className="aspect-[4/5] h-auto w-full object-cover object-[60%_50%]"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
