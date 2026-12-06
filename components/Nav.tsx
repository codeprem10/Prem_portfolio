const links: { href: string; label: string; wide?: boolean }[] = [
  { href: "#about", label: "About", wide: true },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#services", label: "Services", wide: true },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b rule bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-page items-center justify-between gap-6 px-5 md:px-8" aria-label="Main">
        <a href="#top" className="shrink-0 whitespace-nowrap font-bold" style={{ fontVariationSettings: '"wdth" 125' }}>
          Prem Gore
        </a>
        <ul className="flex gap-5 overflow-x-auto text-[0.95rem] text-muted [scrollbar-width:none]">
          {links.map((l) => (
            <li key={l.href} className={l.wide ? "shrink-0 max-sm:hidden" : "shrink-0"}>
              <a href={l.href} className="hover:text-ink">{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
