import Image from "next/image";

import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper py-20 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeader id="projects-title" index="02" title="SELECTED WORK" />

        <p className="reveal mt-8 max-w-[46ch] text-[1.05rem] leading-[1.65] text-muted">
          Four independent builds, each linked to its live deployment so you can try it
          yourself. They range from a content-led studio site to full-stack web applications.
        </p>

        <div className="mt-14 flex flex-col gap-16 md:mt-16 md:gap-20 lg:gap-24">
          {projects.map((project, index) => {
            const imageOnLeft = index % 2 === 1;
            const hostname = new URL(project.url).hostname;

            return (
              <article
                key={project.slug}
                aria-labelledby={`project-${project.slug}-title`}
                className="reveal group grid items-center gap-7 lg:grid-cols-12 lg:gap-x-10"
              >
                <figure
                  className={[
                    "lg:col-span-7",
                    imageOnLeft ? "lg:order-1" : "lg:order-2",
                  ].join(" ")}
                >
                  <div className="relative overflow-hidden rounded-[8px] bg-mist ring-1 ring-navy/10">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 640px, (min-width: 768px) 90vw, 92vw"
                      className="project-shot aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                  <figcaption className="mt-3 text-[12px] font-medium tracking-[0.06em] text-muted">
                    {hostname}
                  </figcaption>
                </figure>

                <div
                  className={[
                    "lg:col-span-5",
                    imageOnLeft ? "lg:order-2 lg:pl-2" : "lg:order-1 lg:pr-2",
                  ].join(" ")}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-[clamp(2.5rem,3.2vw,3.4rem)] leading-[0.9] text-leaf"
                    >
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="h-px min-w-6 flex-1 self-center bg-navy/15" />
                    <span className="eyebrow min-w-0 text-right text-muted">{project.kind}</span>
                  </div>

                  <h3
                    id={`project-${project.slug}-title`}
                    className="mt-5 font-display text-[clamp(2rem,2.9vw,2.8rem)] leading-[0.95] tracking-[0.01em] text-navy"
                  >
                    {project.name}
                  </h3>

                  {project.note ? (
                    <p className="mt-3.5 inline-flex items-center gap-2 rounded-[5px] bg-cloud-soft px-2.5 py-1 text-[11px] leading-none font-semibold tracking-[0.1em] text-navy uppercase">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />
                      {project.note}
                    </p>
                  ) : null}

                  <p className="mt-4 text-[0.9875rem] leading-[1.68] text-muted">
                    {project.description}
                  </p>

                  <div className="mt-6">
                    <p className="text-[11px] leading-none font-semibold tracking-[0.16em] text-muted uppercase">
                      Built with
                    </p>
                    <p className="mt-2 text-[0.875rem] leading-[1.6] text-navy/80">
                      {project.stack.join(" · ")}
                    </p>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/button mt-7 inline-flex h-11 items-center gap-2 rounded-[7px] bg-navy pr-4 pl-5 text-[12.5px] font-semibold tracking-[0.14em] text-paper uppercase transition-colors duration-200 hover:bg-navy-deep"
                  >
                    Visit live site
                    <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
                    <span className="sr-only">
                      : {project.name} (opens in a new tab)
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
