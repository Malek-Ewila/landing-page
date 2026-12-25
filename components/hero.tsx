import Image from "next/image";

import profilePhoto from "@/public/images/profile.webp";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/icons";
import { site } from "@/lib/site";

/*
 * The scribble oval around the name: geometry traced from the provided
 * "wide ovals scribble set" reference (a single continuous hand-drawn loop —
 * starting near the top at (363, 12), the pen sweeps down the left side,
 * across the bottom, climbs the right side, and finishes with three quick
 * scribble passes with small hooks across the top to close where it started).
 * Stretched over the whole name with preserveAspectRatio="none"; vector-effect
 * keeps the stroke weight uniform at every screen size. The stroke sits behind
 * the letterforms (negative z-index) and the SVG ignores pointer events, so the
 * name stays fully readable, selectable, and clickable. It is decorative, so it
 * is hidden from assistive technology. The draw-on animation lives in
 * globals.css (`.scribble-path`); under prefers-reduced-motion the finished
 * oval simply shows, undrawn.
 */
const scribbleOvalPath =
  "M 363 12 C 227 26, 127 60, 56 116 C 34 134, 18 154, 9 175 C 1 194, 0 213, 6 229 C 11 241, 19 252, 32 261 C 43 269, 56 276, 71 281 C 111 295, 163 305, 225 312 C 282 319, 347 322, 417 323 C 425 323, 433 323, 442 323 C 565 323, 695 314, 803 298 C 859 289, 903 276, 936 258 C 978 235, 1000 203, 1000 165 C 1000 133, 984 106, 952 84 C 921 64, 878 49, 823 41 C 737 27, 647 18, 549 12 C 641 12, 733 19, 819 24 C 871 28, 920 31, 966 33 C 968 33, 969 31, 969 29 C 969 27, 968 25, 966 25 C 920 23, 871 20, 819 17 C 698 9, 563 0, 436 6 C 357 4, 272 3, 177 4 C 175 4, 174 6, 174 8 C 174 10, 176 12, 178 12 C 178 12, 178 12, 178 12 C 244 11, 305 11, 363 12 Z";

function ScribbleOval() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 323"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-[0.19em] -left-[0.16em] -z-10 h-[calc(100%+0.38em)] w-[calc(100%+0.32em)] text-leaf"
    >
      <path
        d={scribbleOvalPath}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1000}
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
