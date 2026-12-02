import { ArrowRight } from "lucide-react";
import { projects, showComingSoon } from "../data/site";
import { ProjectCard, YourBusinessCard } from "../components/ProjectCard";
import { SectionHeading } from "../components/SectionHeading";
import { useLang } from "../i18n/lang";

const visible = projects.filter((p) => p.status === "published" || showComingSoon);

if (import.meta.env.DEV) {
  for (const p of projects) {
    if (p.status === "published" && !p.url) {
      console.warn(`[site.ts] O projeto "${p.name}" está publicado mas sem url: o cartão não será clicável.`);
    }
  }
}

/**
 * Projetos sem passagem automática: quem decide o ritmo é o visitante.
 * Celular: rolagem lateral com encaixe (o próximo cartão aparece na borda).
 * Tablet e computador: grade de 2 colunas, com todos os projetos à vista.
 *
 * `relative` em cada item: os textos só para leitor de tela (.sr-only) são `position: absolute`
 * e, sem um ancestral posicionado aqui dentro, escapam do recorte da rolagem e alargam a página.
 */
const itemClass = "relative w-[85%] shrink-0 snap-start md:w-auto";

export function Projects() {
  const { t } = useLang();

  return (
    <section aria-labelledby="projetos" className="section">
      <div className="container-site">
        <SectionHeading
          id="projetos"
          title={t.projects.title}
          text={t.projects.text}
          aside={<p className="max-w-[44ch] font-medium">{t.projects.note}</p>}
        />

        {/* O padding de 8px deixa o anel de foco aparecer sem ser cortado. */}
        <ul
          aria-label={t.projects.listLabel}
          className="-mx-2 flex snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto overscroll-x-contain p-2 scrollbar-none md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {visible.map((p) => (
            <li key={p.slug} className={itemClass}>
              <ProjectCard project={p} />
            </li>
          ))}
          <li className={itemClass}>
            <YourBusinessCard />
          </li>
        </ul>
        <p aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-sm text-muted md:hidden">
          {t.projects.swipeHint}
          <ArrowRight size={16} />
        </p>
      </div>
    </section>
  );
}
