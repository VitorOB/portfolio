import { Check, ShieldCheck } from "lucide-react";
import { ContactButton } from "../components/ContactButton";
import { InView } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { featuresShown, highlightLabel, pricing, type PricingPlan } from "../data/site";
import { useLang } from "../i18n/lang";
import { stagger } from "../lib/motion";

function Feature({ children }: { children: string }) {
  return (
    <li className="flex gap-3 text-[0.9375rem] leading-snug">
      <Check aria-hidden="true" size={18} strokeWidth={2.5} className="mt-px shrink-0 text-success" />
      {children}
    </li>
  );
}

function PlanCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const { lang, t } = useLang();
  const titleId = `plano-${plan.id}`;
  const features = plan.features[lang];
  const first = features.slice(0, featuresShown);
  const rest = features.slice(featuresShown);
  const installments = plan.installments?.[lang];

  return (
    <li
      style={stagger(index)}
      className={`rv relative flex min-w-0 flex-col rounded-[var(--radius-card)] bg-surface p-6 md:p-8 ${
        plan.highlight ? "ring-2 ring-accent" : "ring-1 ring-ink/[0.07] ring-inset"
      }`}
    >
      {plan.highlight && (
        <p className="absolute -top-3.5 left-6 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-white md:left-8">
          {highlightLabel[lang]}
        </p>
      )}

      <h3 id={titleId} className="h3 text-[1.5rem] md:text-[1.625rem]">
        {plan.name[lang]}
      </h3>
      <p className="display mt-5 text-[clamp(2.5rem,1.6rem+4vw,4rem)] tabular-nums">{plan.price[lang]}</p>
      {installments && <p className="mt-1 font-semibold tabular-nums">{installments}</p>}
      <p className="mt-2 text-[0.9375rem] text-muted">{plan.note[lang]}</p>

      <p className="mt-7 border-t border-line pt-5 text-sm font-semibold">{t.pricing.includes}</p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {first.map((f) => (
          <Feature key={f}>{f}</Feature>
        ))}
      </ul>
      {rest.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-[0.9375rem] font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent group-open:hidden [&::-webkit-details-marker]:hidden">
            {t.pricing.seeAll} (+{rest.length})
          </summary>
          <ul className="flex flex-col gap-2.5 pt-2.5">
            {rest.map((f) => (
              <Feature key={f}>{f}</Feature>
            ))}
          </ul>
        </details>
      )}

      <div className="flex-1" />
      <ContactButton
        message={plan.message[lang]}
        variant={plan.highlight ? "primary" : "outline"}
        icon
        className="mt-8 w-full"
      >
        {t.pricing.button}
        <span className="sr-only">: {plan.name[lang]}</span>
      </ContactButton>
    </li>
  );
}

/** Serviço opcional (manutenção): faixa larga abaixo dos planos, sem botão próprio. */
function AddonStrip({ plan }: { plan: PricingPlan }) {
  const { lang, t } = useLang();
  return (
    <div className="rv mt-6 grid gap-6 rounded-[var(--radius-card)] bg-bg-deep p-6 md:grid-cols-12 md:gap-6 md:p-8">
      <div className="md:col-span-5">
        <h3 className="h3 text-[1.375rem] md:text-[1.5rem]">{plan.name[lang]}</h3>
        <p className="display mt-3 text-[2.25rem] tabular-nums">{plan.price[lang]}</p>
        <p className="mt-2 max-w-[44ch] text-[0.9375rem] text-muted">{plan.note[lang]}</p>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="text-sm font-semibold">{t.pricing.addonIncludes}</p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {plan.features[lang].map((f) => (
            <Feature key={f}>{f}</Feature>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Abre a pergunta sobre pagamento no FAQ e leva até ela. */
function openPaymentFaq() {
  const item = document.getElementById("faq-pagamento");
  if (item instanceof HTMLDetailsElement) item.open = true;
}

/** Planos com preço fechado. Tudo vem de site.ts → pricing (e some com showPricing = false). */
export function Pricing() {
  const { t } = useLang();
  const plans = pricing.filter((p) => !p.addon);
  const addons = pricing.filter((p) => p.addon);

  return (
    <section aria-labelledby="precos" className="section pt-0 md:pt-0">
      <div className="container-site">
        <SectionHeading id="precos" title={t.pricing.title} text={t.pricing.text} />
        <InView>
          <ul className={`grid gap-6 pt-3.5 md:gap-4 ${plans.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
            {plans.map((plan, i) => (
              <PlanCard key={plan.id} plan={plan} index={i} />
            ))}
          </ul>
          {addons.map((plan) => (
            <AddonStrip key={plan.id} plan={plan} />
          ))}
        </InView>
        <p className="mt-8 inline-flex items-center gap-2.5 font-semibold">
          <ShieldCheck aria-hidden="true" size={20} className="shrink-0 text-success" />
          {t.pricing.guarantee}
        </p>
        <p className="mt-3 max-w-[70ch] text-[0.9375rem] text-muted">{t.pricing.note}</p>
        <a
          href="#faq-pagamento"
          onClick={openPaymentFaq}
          className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {t.pricing.faqLink}
        </a>
      </div>
    </section>
  );
}
