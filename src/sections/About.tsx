import { useState } from "react";
import { AtSign, Copy, Check, Mail, MessageCircle } from "lucide-react";
import { ContactButton } from "../components/ContactButton";
import { InView } from "../components/Reveal";
import { owner } from "../data/site";
import { useLang } from "../i18n/lang";
import { whatsappUrl } from "../lib/contact";
import { rv } from "../lib/motion";

/** Copia o e-mail: quem não tem aplicativo de e-mail configurado ainda consegue falar comigo. */
function CopyEmail() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(owner.email).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        });
      }}
      className="btn inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-accent hover:bg-accent/10"
    >
      {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
      <span aria-live="polite">{copied ? t.about.copied : t.about.copy}</span>
    </button>
  );
}

/**
 * Quem está por trás do site. Sem foto: a presença vem da voz em primeira pessoa e de um
 * cartão de contato no formato de conversa do WhatsApp (a mesma linguagem das cenas da página).
 */
export function About() {
  const { lang, t } = useLang();
  const initials = owner.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const row = "flex min-h-14 items-center justify-between gap-4 border-t border-line py-2";

  return (
    <section aria-labelledby="quem-faz" className="section pt-0 md:pt-0">
      <InView className="container-site grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="rv lg:col-span-6">
          <h2 id="quem-faz" className="display h2">
            {t.about.title}
          </h2>
          <div className="mt-6 flex max-w-[52ch] flex-col gap-4 text-lg leading-[1.55] text-muted md:text-xl">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="rv lg:col-span-5 lg:col-start-8" style={rv(120)}>
          <div className="rounded-[var(--radius-card)] bg-surface p-6 ring-1 ring-ink/[0.07] ring-inset md:p-8">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="display grid size-14 shrink-0 place-items-center rounded-full bg-ink text-xl text-white">
                {initials}
              </span>
              <div>
                <p className="h3 text-[1.5rem]">{owner.name}</p>
                <p className="mt-0.5 inline-flex items-center gap-2 text-sm font-medium text-success">
                  <span aria-hidden="true" className="live-dot size-2 rounded-full bg-live" />
                  {t.about.status}
                </p>
              </div>
            </div>

            <dl className="mt-6 text-[0.9375rem]">
              {owner.whatsappNumber && (
                <div className={row}>
                  <dt className="inline-flex items-center gap-2 text-muted">
                    <MessageCircle aria-hidden="true" size={17} />
                    {t.about.whatsappLabel}
                  </dt>
                  <dd>
                    <a
                      href={whatsappUrl(lang)}
                      target="_blank"
                      rel="noopener"
                      className="font-semibold tabular-nums underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                    >
                      {owner.whatsappDisplay}
                      <span className="sr-only"> {t.newTabWhatsApp}</span>
                    </a>
                  </dd>
                </div>
              )}
              {owner.instagram && (
                <div className={row}>
                  <dt className="inline-flex items-center gap-2 text-muted">
                    <AtSign aria-hidden="true" size={17} />
                    {t.about.instagramLabel}
                  </dt>
                  <dd>
                    <a
                      href={owner.instagram}
                      target="_blank"
                      rel="noopener"
                      className="font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                    >
                      {owner.instagramHandle}
                      <span className="sr-only"> {t.newTab}</span>
                    </a>
                  </dd>
                </div>
              )}
              {owner.email && (
                <div className="flex flex-col gap-1 border-y border-line py-3">
                  <dt className="inline-flex items-center gap-2 text-muted">
                    <Mail aria-hidden="true" size={17} />
                    {t.about.emailLabel}
                  </dt>
                  <dd className="flex min-w-0 flex-wrap items-center justify-between gap-x-2">
                    <span className="font-semibold break-all">{owner.email}</span>
                    <CopyEmail />
                  </dd>
                </div>
              )}
            </dl>

            <ContactButton variant="primary" icon className="mt-7 w-full">
              {t.cta}
            </ContactButton>
          </div>
        </div>
      </InView>
    </section>
  );
}
