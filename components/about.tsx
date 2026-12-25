import { SectionHeader } from "@/components/section-header";

const approach = [
  {
    title: "Understand the problem",
    description: "Who the site is for, what it needs to do, and what a good result looks like.",
  },
  {
    title: "Plan the structure",
    description: "Routes, content, and data worked out before any interface is built.",
  },
  {
    title: "Design the interface",
    description: "Clear layouts and typography that make the next step obvious.",
  },
  {
    title: "Build the functionality",
    description: "Frontend and backend written to work together, with validation where it matters.",
  },
  {
    title: "Test and refine",
    description: "Real flows checked on different screens, then the rough edges smoothed out.",
  },
] as const;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeader id="about-title" index="01" title="ABOUT" />

        <p className="reveal mt-10 max-w-2xl text-[1.2rem] leading-[1.5] font-medium text-navy">
          From the first question to the finished thing.
        </p>

        <div className="reveal mt-8 grid gap-x-8 gap-y-5 lg:grid-cols-12">
          <p className="text-[1.05rem] leading-[1.7] text-navy lg:col-span-7">
            I work across the frontend and backend, and I care about building useful,
            well-structured web products &mdash; sites and applications that are easy to
            understand and dependable once they&rsquo;re live.
          </p>
          <p className="text-[1rem] leading-[1.7] text-muted lg:col-span-5">
            Most projects I take on follow the same five steps. They keep the work focused and
            the result honest: no feature without a reason, and nothing left rough around the
            edges.
          </p>
        </div>

        <ol className="reveal mt-14 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {approach.map((step, index) => (
            <li key={step.title} className="border-t border-navy/15 pt-5">
              <span
                aria-hidden="true"
                className="font-display text-[1rem] leading-none tracking-[0.04em] text-leaf-deep"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2.5 font-display text-[1.4rem] leading-[1.05] tracking-[0.01em] text-navy lg:min-h-[2.2em]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.925rem] leading-[1.6] text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
