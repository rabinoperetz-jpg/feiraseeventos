import { useEffect, useState } from "react";

const links = [
  { href: "#beneficios", label: "Benefícios" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#pacotes", label: "Pacotes" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full px-4 sm:px-6 transition-all duration-500 ${
          scrolled ? "glass-strong glow-border py-2" : "py-3"
        }`}
        style={{ width: "calc(100% - 2rem)" }}
      >
        <a href="#top" className="flex items-center gap-2 font-display text-base font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: "var(--gradient-primary)" }}>
            <span className="h-3 w-3 rounded-full bg-white" />
          </span>
          <span className="text-gradient hidden sm:inline">Feiras & Eventos</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="https://wa.me/5511940494942"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold sm:px-5 sm:text-sm whitespace-nowrap"
        >
          Quero Anunciar
        </a>
      </div>
    </header>
  );
}
