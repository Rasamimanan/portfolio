import React, { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about", label: "about", ext: ".js" },
  { id: "projects", label: "projects", ext: ".js" },
  { id: "cv", label: "cv", ext: ".pdf" },
  { id: "contact", label: "contact", ext: ".js" },
];

export default function Topbar() {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-20 flex items-center gap-6 bg-bg-alt border-b border-border px-4 sm:px-6 py-3">
      <div className="flex items-center gap-2 font-mono text-xs text-muted shrink-0">
        <span className="w-2.5 h-2.5 rounded-full inline-block bg-danger"></span>
        <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#f2c05a]"></span>
        <span className="w-2.5 h-2.5 rounded-full inline-block bg-accent"></span>
        <span className="ml-2 hidden sm:inline">~/portfolio</span>
      </div>

      <nav
        className={`font-mono text-sm gap-1 flex-1 overflow-x-auto
          ${open ? "flex" : "hidden"} sm:flex
          flex-col sm:flex-row
          absolute sm:static top-full left-0 right-0 sm:top-auto
          bg-bg-alt sm:bg-transparent border-b sm:border-b-0 border-border
          px-4 sm:px-0 pb-4 sm:pb-0 z-30`}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setOpen(false)}
            className={`px-3.5 py-2 rounded-t-md border whitespace-nowrap transition-colors
              ${
                active === item.id
                  ? "text-accent bg-bg border-border border-b-bg"
                  : "text-muted border-transparent hover:text-text hover:bg-surface"
              }`}
          >
            {item.label}
            <span className="text-accent-2/70">{item.ext}</span>
          </a>
        ))}
      </nav>

      <button
        className="sm:hidden bg-transparent border border-border text-text rounded-md px-2.5 py-1.5 text-base cursor-pointer"
        aria-label="Sokafy ny navigation"
        onClick={() => setOpen((o) => !o)}
      >
        ☰
      </button>
    </header>
  );
}
