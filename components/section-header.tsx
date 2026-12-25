type SectionHeaderProps = {
  /** The id for the heading element; sections point aria-labelledby at it. */
  id: string;
  /** Zero-padded section index, e.g. "01". Decorative — hidden from AT. */
  index: string;
  /** Short display title in Bebas Neue. */
  title: string;
  /** "light" on paper/mist sections, "dark" on the navy contact panel. */
  tone?: "light" | "dark";
};

/**
 * One shared section masthead: a full-width hairline, then the section index
 * and title set together on the same baseline. This is the element that ties
 * About, Projects, and Contact into one continuous editorial rhythm.
 */
export function SectionHeader({ id, index, title, tone = "light" }: SectionHeaderProps) {
  const dark = tone === "dark";

  return (
    <div className="reveal">
      <div aria-hidden="true" className={dark ? "h-px w-full bg-paper/25" : "h-px w-full bg-navy/15"} />
      <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 md:mt-8">
        <span
          aria-hidden="true"
          className={[
            "font-display text-[clamp(2.7rem,5.6vw,4.6rem)] leading-[0.9]",
            dark ? "text-cloud" : "text-leaf",
          ].join(" ")}
        >
          {index}
        </span>
        <h2
          id={id}
          className={[
            "font-display text-[clamp(2.7rem,5.6vw,4.6rem)] leading-[0.9] tracking-[0.01em]",
            dark ? "text-paper" : "text-navy",
          ].join(" ")}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
