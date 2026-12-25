import { useId } from "react";
import Image from "next/image";

import profilePhoto from "@/public/images/profile.webp";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/icons";
import { site } from "@/lib/site";

/*
 * Exact Top oval vector outline extracted directly from the supplied
 * `wide-ovals-scribble-set.zip` (`6382f018-a739-4a66-ad9e-47e8cd031af1.eps`,
 * cropped to its 1635.91 × 528.73 bounding box). Because the Illustrator EPS
 * stores the scribble as an expanded filled outline rather than a stroked
 * centerline, the exact artwork is rendered with `fill="currentColor"` and
 * revealed along its loop by an animated centerline stroke inside `<mask>`.
 */
const scribbleOvalPath =
  "M 26.31 290.47 C 39.83 258.06, 65.06 226.58, 99.27 199.41 C 223.94 100.39, 407.64 43.45, 660.88 25.33 C 678.24 24.09, 695.75 23.04, 713.35 22.17 C 749.54 23.38, 784.9 24.84, 819.52 26.55 C 1009.38 35.94, 1181.02 52.93, 1344.26 78.49 C 1432.9 92.37, 1502.12 115.67, 1550.02 147.75 C 1599.05 180.59, 1623.91 221.7, 1623.91 269.95 C 1623.91 300.47, 1614.78 328.3, 1596.78 352.67 C 1580.4 374.84, 1556.27 394.76, 1525.05 411.87 C 1473.48 440.15, 1401.47 461.47, 1311.03 475.25 C 1124.66 503.65, 895.3 518.69, 681.79 516.52 C 567.42 515.36, 462.37 509.35, 369.55 498.65 C 268.87 487.05, 185.04 470.17, 120.41 448.47 C 70.04 431.56, 33.8 402.97, 20.98 370.02 C 12.31 347.75, 14.21 319.49, 26.31 290.47 Z M 51.9 426.83 C 69.57 440.16, 91.94 451.57, 116.59 459.85 C 182.02 481.81, 266.66 498.88, 368.18 510.57 C 461.41 521.32, 566.88 527.36, 681.67 528.52 C 695.26 528.66, 708.92 528.73, 722.62 528.73 C 924.83 528.73, 1137.73 513.8, 1312.84 487.12 C 1404.67 473.12, 1478.01 451.35, 1530.82 422.4 C 1600.55 384.17, 1635.91 332.88, 1635.91 269.95 C 1635.91 217.45, 1609.26 172.98, 1556.7 137.78 C 1507.34 104.72, 1436.49 80.78, 1346.12 66.63 C 1205.21 44.57, 1058.08 28.88, 898.45 18.93 C 1048.18 20.39, 1199.77 30.31, 1339.22 39.43 C 1424.24 45, 1504.55 50.25, 1579.55 53.38 C 1582.87 53.51, 1585.66 50.94, 1585.8 47.63 C 1585.94 44.32, 1583.36 41.53, 1580.05 41.39 C 1505.2 38.27, 1424.95 33.02, 1340 27.46 C 1142.3 14.52, 920.33 0, 713.26 10.16 C 584.41 5.88, 444.99 4.8, 290.3 6.84 C 286.99 6.89, 284.34 9.61, 284.38 12.92 C 284.43 16.21, 287.1 18.84, 290.38 18.84 C 290.41 18.84, 290.44 18.84, 290.46 18.84 C 398.45 17.41, 498.98 17.51, 593.65 19.16 C 371.79 42.24, 207.21 98.36, 91.8 190.01 C 56.01 218.44, 29.53 251.58, 15.24 285.85 C 1.93 317.75, 0 349.19, 9.8 374.37 C 17.36 393.82, 31.53 411.47, 51.9 426.83 Z";

/*
 * Centerline reveal path (exact arc length: 6074.94 units in 1635.91 × 528.73
 * viewBox space) starting near the top-left at (593.65, 13.16), sweeping down
 * the left side, across the bottom, up the right side, and finishing with the
 * top scribble passes.
 */
const scribbleRevealMaskPath =
  "M 593.65 13.16 C 389.72 34.24, 215.57 94.38, 95.54 194.71 C 60.53 222.51, 34.68 254.82, 20.78 288.16 C 8.07 318.62, 6.11 348.47, 15.39 372.2 C 23.22 392.25, 36.85 410.05, 55.5 424.5 C 76.5 439.5, 97.5 449, 118.5 454.16 C 183.53 475.99, 267.77 492.96, 368.87 504.61 C 461.89 515.34, 567.15 521.36, 681.73 522.52 C 695.26 522.66, 708.92 522.73, 722.62 522.73 C 924.83 522.73, 1131.18 508.73, 1311.94 481.19 C 1403.07 467.26, 1475.75 445.75, 1527.94 417.14 C 1595.5 379.5, 1629.91 329.5, 1629.91 269.95 C 1629.91 219.58, 1604.16 176.79, 1553.36 142.77 C 1504.73 110.2, 1434.7 86.58, 1345.19 72.56 C 1182 47, 1011 29, 819.5 20.5 C 765 17.5, 713.3 16.2, 660.9 19.3 C 980 15, 1310 35, 1579.8 47.38 C 1300 30, 990 8, 713.26 14 C 584.41 11.88, 444.99 10.8, 290.38 12.84 C 398.45 11.41, 498.98 11.51, 593.65 13.16";

function ScribbleOval() {
  const maskId = useId();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1635.91 528.73"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-[0.19em] -left-[0.16em] -z-10 h-[calc(100%+0.38em)] w-[calc(100%+0.32em)] text-leaf"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <path
            d={scribbleRevealMaskPath}
            fill="none"
            stroke="white"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="scribble-path"
          />
        </mask>
      </defs>
      <path
        d={scribbleOvalPath}
        fill="currentColor"
        fillRule="evenodd"
        mask={`url(#${maskId})`}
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
