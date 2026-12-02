/**
 * Configuração central do site.
 * Para adicionar um projeto: inclua um item em `projects` e coloque a miniatura
 * em public/projects/<slug>.webp (ou rode `npm run screenshots`). Veja o README.
 *
 * Textos com { pt, en } aparecem em português ou inglês conforme o idioma escolhido.
 * Os textos das seções ficam em src/data/content.ts.
 */

export type Lang = "pt" | "en";
export type Localized = Record<Lang, string>;
export type ContactChannel = "whatsapp" | "email";

export const owner = {
  name: "Vitor Otávio",
  /** Só números, com código do país e DDD (ex.: 5531999999999). Preencher antes de publicar. */
  whatsappNumber: "5531993628211",
  /** Mensagem que já vem escrita ao abrir o WhatsApp, no idioma da página. */
  whatsappMessage: {
    pt: "Olá, Vitor! Vi seu portfólio e quero saber mais sobre um site para o meu negócio.",
    en: "Hi Vitor! I saw your portfolio and I'd like to know more about a website for my business.",
  } satisfies Localized,
  /** URL completa do perfil (ex.: https://instagram.com/usuario). Vazio = link escondido. */
  instagram: "https://www.instagram.com/vitorotavio.web/",
  /** E-mail de contato. Vazio = link escondido e a versão em inglês usa o WhatsApp. */
  email: "vitor.otavio15@gmail.com",
  /** Assunto e texto que já vêm escritos ao abrir o e-mail, no idioma da página. */
  emailSubject: {
    pt: "Quero um site para o meu negócio",
    en: "Website for my business",
  } satisfies Localized,
  emailBody: {
    pt: "Olá, Vitor! Vi seu portfólio e quero saber mais sobre um site para o meu negócio.\n\nMeu negócio: \nO que eu preciso: ",
    en: "Hi Vitor! I saw your portfolio and I'd like to know more about a website for my business.\n\nMy business: \nWhat I need: ",
  } satisfies Localized,
  /**
   * Canal de contato principal de cada idioma (botões "Quero meu site", "Pedir orçamento" etc.).
   * "email" só vale se `email` estiver preenchido; senão cai para o WhatsApp.
   */
  primaryContact: { pt: "whatsapp", en: "email" } satisfies Record<Lang, ContactChannel>,
  /** Endereço público deste portfólio, sem barra no final (ex.: https://portfolio.vitorotavio.workers.dev). Usado no Open Graph, nos links de idioma e no JSON-LD. */
  siteUrl: "https://portfolio.vitorotavio.workers.dev",
  /** Número como aparece escrito na página. */
  whatsappDisplay: "+55 31 99362-8211",
  /** @ do Instagram como aparece escrito na página. */
  instagramHandle: "@vitorotavio.web",
};

export const seo = {
  title: {
    pt: "Vitor Otávio — Criação de sites profissionais",
    en: "Vitor Otávio — Professional website design",
  } satisfies Localized,
  description: {
    pt: "Sites profissionais prontos em até 7 dias: passam confiança, abrem rápido no celular e levam o cliente direto para o seu WhatsApp. Preço fechado e prévia sem compromisso.",
    en: "Professional websites ready in up to 7 days: they build trust, load fast on mobile and turn visitors into customers. Fixed price and a no-commitment preview.",
  } satisfies Localized,
};

/** false = esconde de uma vez todos os cartões "Em breve". */
export const showComingSoon = true;

export type ProjectStatus = "published" | "coming-soon";

export interface Project {
  slug: string;
  name: string;
  /** Linha "segmento · tipo de site". */
  description: Localized;
  /** Link do site publicado. Vazio = cartão não clicável. */
  url: string;
  /** Caminho da miniatura dentro de /public (1200×750, WebP). */
  image: string;
  /** Selo verde de desempenho. Só números reais medidos. */
  badge?: Localized;
  /** true = o site do projeto tem versão em inglês; na versão em inglês do portfólio o link abre com ?lang=en. */
  hasEnglish?: boolean;
  status: ProjectStatus;
  /** Cor de fundo da miniatura dos projetos "em breve" (suave). */
  placeholderColor?: string;
}

export const projects: Project[] = [
  {
    slug: "forno-e-grao",
    name: "Forno & Grão",
    description: { pt: "Padaria · site institucional", en: "Bakery · business website" },
    url: "https://forno-e-grao.vercel.app",
    image: "/projects/forno-e-grao.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "tempero-da-vila",
    name: "Tempero da Vila",
    description: { pt: "Restaurante · pedidos pelo WhatsApp", en: "Restaurant · orders via WhatsApp" },
    url: "https://tempero-da-vila-tau.vercel.app",
    image: "/projects/tempero-da-vila.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "lume",
    name: "Lume",
    description: { pt: "Alta gastronomia · reservas", en: "Fine dining · reservations" },
    url: "https://lume-cozinha-de-autor.vercel.app",
    image: "/projects/lume.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "studio-lirio",
    name: "Studio Lírio",
    description: {
      pt: "Salão de beleza · agendamento pelo WhatsApp",
      en: "Beauty salon · booking via WhatsApp",
    },
    url: "https://studio-lirio.vercel.app",
    image: "/projects/studio-lirio.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "confeitaria-lucrativa",
    name: "Confeitaria Lucrativa",
    description: { pt: "Curso online · página de vendas", en: "Online course · sales page" },
    url: "https://confeitaria-lucrativa-five.vercel.app",
    image: "/projects/confeitaria-lucrativa.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "ana-lira-beauty",
    name: "Ana Lira Beauty",
    description: {
      pt: "Maquiadora de noivas · site one page",
      en: "Bridal makeup artist · one-page website",
    },
    url: "https://ana-lira-beauty.vercel.app",
    image: "/projects/ana-lira-beauty.webp",
    hasEnglish: true,
    status: "published",
  },
  {
    slug: "recanto-aurora",
    name: "Recanto Aurora",
    description: {
      pt: "Espaço de eventos · galeria e consulta de data",
      en: "Event venue · photo gallery and date inquiry",
    },
    url: "https://recanto-aurora.vercel.app",
    image: "/projects/recanto-aurora.webp",
    status: "published",
  },
  {
    slug: "atelier-mares",
    name: "Atelier Marés",
    description: {
      pt: "Arquitetura e interiores · portfólio de projetos",
      en: "Architecture and interiors · project portfolio",
    },
    url: "https://atelier-mares.vercel.app",
    image: "/projects/atelier-mares.webp",
    status: "published",
  },
  // Exemplo de projeto ainda não pronto (aparece com selo "Em breve" se showComingSoon = true):
  // { slug: "clinica", name: "Clínica", description: { pt: "Saúde · agendamento", en: "Healthcare · booking" },
  //   url: "", image: "", status: "coming-soon", placeholderColor: "#E6ECF5" },
];

/* ------------------------------------------------------------------ */
/* Preços (seção "Preços")                                              */
/* ------------------------------------------------------------------ */

/** false = esconde a seção de preços inteira (e o item "Preços" do menu). */
export const showPricing = true;

export interface PricingPlan {
  id: string;
  name: Localized;
  /**
   * Valor como aparece na tela: em reais no português e em dólar no inglês (clientes de fora).
   * Entre "R$" e o número há um espaço inseparável (não quebra a linha no meio do preço).
   */
  price: Localized;
  /** Linha de apoio abaixo do preço. */
  note: Localized;
  /** true = cartão em destaque (borda azul e selo `highlightLabel`). */
  highlight?: boolean;
  features: Record<Lang, string[]>;
  /** Mensagem que já vem escrita ao tocar em "Quero este" (WhatsApp em PT, e-mail em EN). */
  message: Localized;
  /** Linha de parcelamento abaixo do preço (vazia = não aparece). */
  installments?: Localized;
  /** true = serviço opcional que se soma a um plano (aparece como faixa, sem botão próprio). */
  addon?: boolean;
}

/** Quantos itens de cada plano aparecem antes do "ver tudo que vem incluso". */
export const featuresShown = 5;

/** Texto do selo do cartão em destaque. */
export const highlightLabel: Localized = { pt: "Recomendado", en: "Recommended" };

export const pricing: PricingPlan[] = [
  {
    id: "site",
    name: { pt: "Site para o seu negócio", en: "Business website" },
    price: { pt: "R$ 497", en: "$290" },
    note: {
      pt: "Pagamento único · Pix ou cartão",
      en: "One-time payment · card, PayPal or bank transfer",
    },
    installments: { pt: "ou 3x de R$ 165,67 sem juros", en: "" },
    highlight: true,
    features: {
      pt: [
        "Textos escritos para você",
        "Botão de WhatsApp com mensagem pronta",
        "Serviços, horários, endereço e mapa",
        "Domínio .com.br no seu nome, 1º ano incluso",
        "2 rodadas de ajustes",
        "Layout com as cores do seu negócio",
        "Funciona no celular, tablet e computador",
        "Preparado para aparecer no Google",
        "Imagem bonita ao compartilhar o link no WhatsApp",
      ],
      en: [
        "Copy written for you",
        "Contact buttons (WhatsApp, phone or email)",
        "Services, hours, address and map",
        "Domain in your name, 1st year included",
        "2 rounds of revisions",
        "Layout in your brand colors",
        "Works on phone, tablet and desktop",
        "Ready to show up on Google",
        "A good-looking preview when your link is shared",
      ],
    },
    message: {
      pt: "Olá, Vitor! Vi seu portfólio e quero saber mais sobre o Site para o meu negócio.",
      en: "Hi Vitor! I saw your portfolio and I'd like to know more about the Business website.",
    },
  },
  {
    id: "landing",
    name: { pt: "Página de vendas", en: "Sales page" },
    price: { pt: "R$ 697", en: "$390" },
    note: {
      pt: "Pagamento único · Pix ou cartão",
      en: "One-time payment · card, PayPal or bank transfer",
    },
    installments: { pt: "ou 3x de R$ 232,33 sem juros", en: "" },
    features: {
      pt: [
        "Página focada em vender um produto, serviço ou promoção",
        "Texto de vendas, oferta e perguntas frequentes",
        "Animações leves",
        "Botão de compra ou WhatsApp",
        "Domínio .com.br no seu nome, 1º ano incluso",
        "2 rodadas de ajustes",
      ],
      en: [
        "A page built to sell a product, service or promotion",
        "Sales copy, offer and FAQ",
        "Subtle animations",
        "Buy or contact button",
        "Domain in your name, 1st year included",
        "2 rounds of revisions",
      ],
    },
    message: {
      pt: "Olá, Vitor! Vi seu portfólio e quero saber mais sobre a Página de vendas.",
      en: "Hi Vitor! I saw your portfolio and I'd like to know more about the Sales page.",
    },
  },
  {
    id: "plano",
    name: { pt: "Manutenção mensal (opcional)", en: "Monthly care plan (optional)" },
    price: { pt: "R$ 49/mês", en: "$29/month" },
    note: {
      pt: "Soma a qualquer um dos dois · sem fidelidade, cancele quando quiser. Sem a manutenção, você recebe os arquivos do site e eu ajudo a publicar numa hospedagem sua.",
      en: "Adds on to either one · no commitment, cancel anytime. Without it, you get the website files and I help you put them on your own hosting.",
    },
    addon: true,
    features: {
      pt: [
        "Hospedagem do site",
        "Até 2 alterações por mês (texto, foto, horário, preço)",
        "Suporte pelo WhatsApp em dias úteis",
        "Renovação do domínio acompanhada",
      ],
      en: [
        "Website hosting",
        "Up to 2 changes a month (text, photo, hours, prices)",
        "Email or WhatsApp support on business days",
        "Domain renewal taken care of",
      ],
    },
    message: {
      pt: "Olá, Vitor! Vi seu portfólio e quero saber mais sobre o Plano mensal.",
      en: "Hi Vitor! I saw your portfolio and I'd like to know more about the Monthly plan.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Dúvidas frequentes (seção "Dúvidas" e JSON-LD FAQPage em português)  */
/* ------------------------------------------------------------------ */

export const faq: { id?: string; question: Localized; answer: Localized }[] = [
  {
    question: { pt: "Preciso entender de site ou tecnologia?", en: "Do I need to know anything about websites or tech?" },
    answer: {
      pt: "Não. Você me manda as informações pelo WhatsApp e eu cuido de tudo: textos, layout, publicação e endereço.",
      en: "No. You send me your information and I take care of everything: copy, layout, publishing and domain.",
    },
  },
  {
    question: { pt: "Em quanto tempo o site fica pronto?", en: "How long does it take?" },
    answer: {
      pt: "Em até 7 dias depois que eu receber as informações e fotos do seu negócio.",
      en: "Up to 7 days after I receive your business information and photos.",
    },
  },
  {
    question: { pt: "O domínio .com.br está incluso?", en: "Is the domain included?" },
    answer: {
      pt: "Sim. O primeiro ano já está no preço. Eu registro e configuro, e o domínio fica no seu nome e CPF/CNPJ, então é seu de verdade. A partir do 2º ano, a renovação (cerca de R$ 40 por ano) está inclusa na manutenção mensal ou você paga direto.",
      en: "Yes. The first year is included in the price, with a .com or your country's ending. I register and set it up in your name, so it's truly yours. From the 2nd year on, the renewal (about $15 to $25 a year) is included in the monthly plan, or you pay it directly.",
    },
  },
  {
    id: "faq-pagamento",
    question: { pt: "Como posso pagar?", en: "How can I pay?" },
    answer: {
      pt: "Você só paga depois de ver a prévia e aprovar. Aí pode ser à vista no Pix ou no cartão em até 3x sem juros (4x ou 5x com os juros do cartão). Tudo fica registrado em contrato.",
      en: "You only pay after you see the preview and approve it. Then it's by card, PayPal or international bank transfer. Prices are in US dollars, and everything is set out in a contract.",
    },
  },
  {
    question: { pt: "Sou obrigado a assinar a manutenção mensal?", en: "Do I have to sign up for the monthly plan?" },
    answer: {
      pt: "Não. Ele é opcional e sem fidelidade. Se cancelar, você recebe os arquivos do site e eu ajudo a transferir.",
      en: "No. It's optional, with no commitment. If you cancel, you get the website files and I help you move it.",
    },
  },
  {
    question: { pt: "Posso mudar alguma coisa depois?", en: "Can I change things later?" },
    answer: {
      pt: "Pode. Na manutenção mensal, até 2 alterações por mês estão inclusas. Mudanças maiores, como uma página nova, são orçadas à parte.",
      en: "Yes. The monthly plan includes up to 2 changes a month. Bigger changes, like a new page, are quoted separately.",
    },
  },
  {
    question: { pt: "E depois do primeiro ano?", en: "What happens after the first year?" },
    answer: {
      pt: "O site continua seu. A renovação do domínio custa cerca de R$ 40 por ano: está inclusa na manutenção mensal ou você paga direto. Sem a manutenção, você recebe os arquivos e eu ajudo a publicar numa hospedagem sua.",
      en: "The website stays yours. The domain renewal costs about $15 to $25 a year: it's included in the monthly care plan, or you pay it directly. Without the plan, you get the files and I help you put them on your own hosting.",
    },
  },
  {
    question: { pt: "Quem vai fazer o meu site?", en: "Who will build my website?" },
    answer: {
      pt: "Eu mesmo, Vitor, de Minas Gerais. Desenvolvo sites desde 2023 e cuido de tudo do começo ao fim, falando direto com você pelo WhatsApp.",
      en: "Me, Vitor, from Minas Gerais, Brazil. I've been building websites since 2023 and I handle everything from start to finish, talking to you directly. I work in English with clients anywhere (Brazil time, UTC−3).",
    },
  },
  {
    question: { pt: "Atende minha cidade?", en: "Do you work with businesses where I am?" },
    answer: {
      pt: "Atendo negócios de todo o Brasil. Todo o processo é feito pelo WhatsApp.",
      en: "Yes, wherever you are. The whole process happens online, by email or WhatsApp.",
    },
  },
];
