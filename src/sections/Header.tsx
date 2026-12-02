import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { owner, showPricing } from "../data/site";
import { useLang } from "../i18n/lang";
import { ContactButton } from "../components/ContactButton";
import { primaryContact } from "../lib/contact";

function LanguageSwitch() {
  const { t, setLang } = useLang();
  const { short, label, target } = t.langSwitch;
  return (
    <button
      type="button"
      onClick={() => setLang(target)}
      className="btn inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-semibold tracking-[0.04em] text-muted hover:text-ink"
    >
      <span lang={target === "en" ? "en" : "pt-BR"}>
        {short}
        <span className="sr-only"> — {label}</span>
      </span>
    </button>
  );
}

export function Header() {
  const { lang, t } = useLang();
  const { channel } = primaryContact(lang);
  // Com a seção de preços escondida (site.ts → showPricing), o item "Preços" some do menu.
  const navItems = t.nav.items.filter((item) => showPricing || item.id !== "precos");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // No topo o cabeçalho some no fundo; depois de rolar ganha fundo e linha, para separar do conteúdo.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Item do menu da seção que está na tela (aria-current), para quem rola uma página longa.
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id)?.closest("section"))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = navItems.find((item) => e.target.contains(document.getElementById(item.id)))?.id;
          if (id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Ao abrir, leva o foco ao primeiro link; Esc fecha e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      data-scrolled={scrolled || open}
      className="sticky top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-300 data-[scrolled=true]:border-line data-[scrolled=true]:bg-bg/85 data-[scrolled=true]:backdrop-blur-md"
    >
      <div className="container-site flex h-16 items-center justify-between gap-3">
        <a
          href="#inicio"
          className="display inline-flex min-h-11 items-center text-[1.375rem] whitespace-nowrap"
          onClick={() => setOpen(false)}
        >
          {owner.name}
        </a>

        <nav aria-label={t.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className="nav-link inline-flex min-h-11 items-center px-3.5 text-[0.9375rem] text-muted hover:text-ink aria-[current=true]:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ContactButton variant="primary" size="sm" icon className="!px-4 sm:!px-5">
            <span className="sm:hidden">{t.ctaShort[channel]}</span>
            <span className="hidden sm:inline">{t.cta}</span>
          </ContactButton>
          <button
            ref={toggleRef}
            type="button"
            className="btn inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
          </button>
        </div>
      </div>

      <div id="menu-mobile" ref={panelRef} hidden={!open} className="menu-panel border-t border-line bg-bg lg:hidden">
        <nav aria-label={`${t.nav.label} (mobile)`} className="container-site py-4">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="display flex min-h-14 items-center border-b border-line text-[2rem]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ContactButton variant="primary" icon className="w-full">
              {t.cta}
            </ContactButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
