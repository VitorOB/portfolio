import type { CSSProperties } from "react";
import { Search } from "lucide-react";
import { ButtonLink } from "../components/Button";
import { ContactButton } from "../components/ContactButton";
import { projects } from "../data/site";
import { useLang } from "../i18n/lang";

/** Atraso de cada peça na entrada (ver .hero-* em index.css). */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * A cena do título: a busca no Google em que o negócio com site aparece primeiro,
 * o concorrente sem site fica para trás, e a mensagem do cliente chega no WhatsApp.
 * É a mesma linguagem das ilustrações de "Por que um site" (decorativa para leitores de tela).
 */
function SearchScene() {
  const { t } = useLang();
  const s = t.hero.scene;
  const forno = projects.find((p) => p.slug === "forno-e-grao");

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px] pb-24 sm:pb-16 lg:max-w-none">
      <div className="hero-card rounded-[var(--radius-card)] bg-surface p-4 shadow-[0_24px_60px_-28px_rgb(20_20_20/0.45)] ring-1 ring-ink/[0.06] sm:p-5" style={delay(520)}>
        <div className="flex items-center gap-3 rounded-full bg-bg px-4 py-3 text-[0.9375rem]">
          <Search size={17} className="shrink-0 text-muted" />
          <span className="truncate">{s.query}</span>
        </div>

        {/* Resultado 1: o negócio com site */}
        <div className="mt-4 overflow-hidden rounded-2xl ring-2 ring-accent">
          {forno?.image && (
            <img
              src={forno.image}
              alt=""
              width={1200}
              height={750}
              decoding="async"
              fetchPriority="high"
              className="block aspect-[16/8] w-full object-cover object-top"
            />
          )}
          <div className="p-4">
            <p className="truncate text-xs text-muted">{s.resultUrl}</p>
            <p className="mt-0.5 font-semibold text-accent">{s.resultTitle}</p>
            <p className="mt-1 text-sm text-muted">{s.resultText}</p>
          </div>
        </div>

        {/* Resultado 2: o concorrente sem site */}
        <div className="mt-3 rounded-2xl px-4 py-3 opacity-60">
          <p className="font-semibold">{s.otherTitle}</p>
          <p className="mt-0.5 text-sm text-muted">{s.otherText}</p>
        </div>
      </div>

      {/* A mensagem que o site trouxe */}
      <div
        className="hero-card absolute bottom-0 left-4 max-w-[78%] sm:left-auto sm:right-[-0.75rem] sm:max-w-[72%]"
        style={delay(820)}
      >
        <p className="mb-1.5 text-xs font-semibold text-muted">{s.chatFrom}</p>
        <p className="rounded-2xl rounded-bl-md bg-[#d9fdd3] px-4 py-3 text-[0.9375rem] leading-snug text-ink shadow-[0_16px_40px_-20px_rgb(20_20_20/0.5)]">
          {s.chat}
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <section id="inicio" aria-labelledby="hero-title" className="overflow-hidden pt-8 pb-20 md:pt-14 md:pb-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 id="hero-title" className="display text-[clamp(2.75rem,1.2rem+3.6vw,4.25rem)]">
            {t.hero.title.map((line, i) => (
              // A máscara (overflow) esconde a frase enquanto ela sobe. O padding guarda acentos e descendentes.
              <span key={i} className="hero-line -my-[0.06em] block overflow-hidden py-[0.06em]">
                <span style={delay(80 + i * 110)}>{line}</span>
                {i < t.hero.title.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="hero-support mt-7 max-w-[46ch] text-lg leading-[1.5] text-muted md:text-xl" style={delay(380)}>
            {t.hero.text}
          </p>
          <div className="hero-support mt-9 flex flex-col gap-3 sm:flex-row" style={delay(440)}>
            <ContactButton variant="primary" icon>
              {t.cta}
            </ContactButton>
            <ButtonLink href="#projetos" variant="outline">
              {t.hero.secondary}
            </ButtonLink>
          </div>
          <ul className="hero-support mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem] font-medium" style={delay(500)}>
            {t.hero.facts.map((fact) => (
              <li key={fact} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <SearchScene />
        </div>
      </div>
    </section>
  );
}
