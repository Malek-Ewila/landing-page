import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-navy bg-navy py-20 text-paper md:py-24">
      <div className="container-page">
        <SectionHeader id="contact-title" index="03" title="HAVE A PROJECT IN MIND?" tone="dark" />

        <div className="reveal mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:items-center">
          <p className="max-w-[34rem] text-[1.05rem] leading-[1.7] text-on-navy-muted lg:col-span-7">
            If you&rsquo;re planning a website or a web application, I&rsquo;d like to hear what
            it needs to do, who it&rsquo;s for, and where you&rsquo;re starting from. A short
            message is enough to begin.
          </p>

          <div className="lg:col-span-5 lg:pl-4">
            {site.email ? (
              <div>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex h-12 items-center gap-2.5 rounded-[7px] bg-cloud px-6 text-[13px] font-semibold tracking-[0.14em] text-navy uppercase transition-colors duration-200 hover:bg-cloud-strong"
                >
                  Email me
                  <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-4 text-sm text-on-navy-muted">{site.email}</p>
              </div>
            ) : (
              /*
               * Clearly marked placeholder: no verified email address exists yet.
               * Setting `site.email` in lib/site.ts swaps this block for a live
               * "Email me" button — nothing else needs to change.
               */
              <div className="rounded-[8px] border border-dashed border-cloud/55 bg-cloud/10 p-6">
                <p className="eyebrow text-cloud">Placeholder</p>
                <p className="mt-3 font-display text-[1.6rem] leading-[1.1] tracking-[0.01em] text-paper">
                  Contact email to be added
                </p>
                <p className="mt-2.5 text-[0.9rem] leading-[1.65] text-on-navy-muted">
                  No verified email address has been configured yet. Before launch, set{" "}
                  <code className="rounded-[4px] bg-paper/10 px-1.5 py-0.5 text-[0.85em] text-paper">
                    email
                  </code>{" "}
                  in{" "}
                  <code className="rounded-[4px] bg-paper/10 px-1.5 py-0.5 text-[0.85em] text-paper">
                    lib/site.ts
                  </code>{" "}
                  to turn this block into a working contact button.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
