import type { ComponentProps } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { useLang } from "../i18n/lang";
import { primaryContact } from "../lib/contact";
import { ButtonLink } from "./Button";

type Props = Omit<ComponentProps<typeof ButtonLink>, "href" | "external"> & {
  /** Ícone do canal (balão do WhatsApp ou envelope): avisa que o botão abre outro aplicativo. */
  icon?: boolean;
  /** Mensagem que substitui a padrão (ex.: a do plano escolhido). */
  message?: string;
};

/**
 * Botão de contato principal do idioma atual (site.ts → owner.primaryContact):
 * WhatsApp em português, e-mail em inglês (se o e-mail estiver preenchido).
 */
export function ContactButton({ icon = false, message, children, ...props }: Props) {
  const { lang, t } = useLang();
  const { href, external, channel } = primaryContact(lang, message);
  const Icon = channel === "email" ? Mail : MessageCircle;
  return (
    <ButtonLink {...props} href={href} external={external}>
      {icon && <Icon aria-hidden="true" size={19} strokeWidth={2.25} className="shrink-0" />}
      {children}
      {channel === "email" && <span className="sr-only"> {t.opensEmail}</span>}
    </ButtonLink>
  );
}
