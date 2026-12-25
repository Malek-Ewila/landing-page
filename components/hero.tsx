import Image from "next/image";

import profilePhoto from "@/public/images/profile.webp";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="container-page grid items-center gap-14 pt-12 pb-16 md:pt-16 md:pb-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="enter text-[1.05rem] leading-[1.5] text-muted">Hi, my name is</p>

          <h1
            id="hero-title"
            className="enter enter-1 mt-[0.45em] mb-0 font-display text-[clamp(3.4rem,10.5vw,7.9rem)] leading-[0.92] tracking-[0.01em] text-navy"
          >
            <span className="hero-underline relative inline-block pb-[0.14em]">
              {site.name}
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
