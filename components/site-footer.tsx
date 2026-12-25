import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-paper">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <a
            href="#top"
            className="inline-block font-display text-[1.55rem] leading-none tracking-[0.04em] text-navy"
          >
            {site.name}
          </a>
          <p className="mt-2 text-sm text-muted">{site.role}</p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link text-[15px] font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-[13px] text-muted">
            &copy; {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
