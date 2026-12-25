import Image from "next/image";

import profilePhoto from "@/public/images/profile.webp";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { navigation, site } from "@/lib/site";

/**
 * Mobile navigation uses a native <details> disclosure, so opening/closing,
 * keyboard operation and the expanded state all work without client-side React.
 * The tiny inline script below only adds conveniences on top of that: closing
 * the panel on link click, outside click, Escape, or when the viewport widens.
 */
const mobileNavScript = `(function(){var nav=document.querySelector("[data-mobile-nav]");if(!nav)return;var summary=nav.querySelector("summary");function close(){nav.removeAttribute("open");}nav.addEventListener("click",function(event){if(event.target.closest("a"))close();});document.addEventListener("click",function(event){if(nav.open&&!nav.contains(event.target))close();});document.addEventListener("keydown",function(event){if(event.key==="Escape"&&nav.open){close();if(summary)summary.focus();}});var desktop=window.matchMedia("(min-width:768px)");desktop.addEventListener("change",function(event){if(event.matches)close();});})();`;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-paper">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-3 rounded-[6px]"
          aria-label={`${site.name} — back to top`}
        >
          <span className="relative size-10 shrink-0 overflow-hidden rounded-[6px] bg-mist ring-1 ring-navy/10">
            <Image
              src={profilePhoto}
              alt=""
              fill
              sizes="96px"
              className="origin-[55%_40%] scale-[1.7] object-cover"
            />
          </span>
          <span className="font-display text-[1.4rem] leading-none tracking-[0.04em] text-navy">
            {site.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link text-[15px] font-medium">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <details className="group md:hidden" data-mobile-nav>
          <summary className="-mr-2 inline-flex size-11 cursor-pointer list-none items-center justify-center rounded-[6px] text-navy transition-colors duration-200 marker:content-none hover:bg-navy/5 [&::-webkit-details-marker]:hidden">
            <span className="sr-only group-open:hidden">Menu</span>
            <span className="sr-only hidden group-open:inline">Close menu</span>
            <MenuIcon className="size-6 group-open:hidden" />
            <CloseIcon className="hidden size-6 group-open:block" />
          </summary>

          <div className="absolute inset-x-0 top-full border-b border-navy/10 bg-paper">
            <nav aria-label="Mobile" className="container-page py-2">
              <ul>
                {navigation.map((item) => (
                  <li key={item.href} className="border-b border-navy/10 last:border-b-0">
                    <a
                      href={item.href}
                      className="block py-4 font-display text-[1.7rem] leading-none tracking-[0.02em] text-navy"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </details>
      </div>

      <script dangerouslySetInnerHTML={{ __html: mobileNavScript }} />
    </header>
  );
}
