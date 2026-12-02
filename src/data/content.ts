/** Textos das seções em português e inglês. A versão em português é a referência de formato. */
import type { Lang } from "./site";

const pt = {
  skipLink: "Pular para o conteúdo",
  newTab: "(abre em nova aba)",
  newTabWhatsApp: "(abre o WhatsApp em nova aba)",
  opensEmail: "(abre o seu aplicativo de e-mail)",
  nav: {
    label: "Principal",
    items: [
      { id: "por-que", label: "Por que um site" },
      { id: "projetos", label: "Projetos" },
      { id: "como-funciona", label: "Como funciona" },
      { id: "precos", label: "Preços" },
      { id: "duvidas", label: "Dúvidas" },
    ],
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  /** Botão de idioma: mostra o idioma de destino. */
  langSwitch: { short: "EN", label: "View in English", target: "en" as Lang },
  cta: "Quero meu site",
  /** Rótulo curto do botão de contato no cabeçalho do celular, por canal. */
  ctaShort: { whatsapp: "WhatsApp", email: "E-mail" },
  hero: {
    /** Uma frase por linha: cada uma entra separada na abertura da página. */
    title: ["Seu cliente procurou no Google.", "Encontrou você ou o concorrente?"],
    text: "Crio sites que passam confiança, abrem rápido no celular e levam o cliente direto para o seu WhatsApp. Para salões, restaurantes, lojas, clínicas e outros negócios locais.",
    secondary: "Ver projetos",
    /** Fatos logo abaixo dos botões. */
    facts: ["Pronto em até 7 dias", "A partir de R$ 497", "Você vê a prévia antes de pagar"],
    /** Cena ao lado do título: a busca no Google em que o seu negócio aparece. */
    scene: {
      query: "padaria perto de mim",
      resultUrl: "fornoegrao.com.br",
      resultTitle: "Forno & Grão · Padaria artesanal",
      resultText: "Aberto agora · fecha às 19h · Rua do Moinho, 48",
      otherTitle: "Outra padaria",
      otherText: "Sem site · só Instagram",
      chat: "Oi! Vi o site de vocês. Ainda tem pão de fermentação natural hoje?",
      chatFrom: "Novo cliente · pelo site",
    },
  },
  why: {
    title: "Só o Instagram não é suficiente.",
    text: "Antes de comprar ou agendar, o cliente pesquisa. Se ele não encontra informação clara, vai para quem tem.",
    items: [
      {
        title: "Seja encontrado.",
        text: "Um site ajuda o seu negócio a aparecer quando alguém procura pelo que você oferece na sua região.",
      },
      {
        title: "Passe confiança.",
        text: "Um site bem feito mostra que o seu negócio é sério antes mesmo da primeira conversa.",
      },
      {
        title: "Não dependa do algoritmo.",
        text: "No Instagram, quem decide quem vê seus posts é a plataforma. No site, suas informações estão sempre lá.",
      },
      {
        title: "Menos perguntas, mais vendas.",
        text: "Serviços, horários e endereço em um só lugar. O cliente chega no WhatsApp pronto para fechar.",
      },
    ],
    /** Textos das pequenas ilustrações de cada motivo (exemplos com os sites demonstrativos). */
    visual: {
      query: "padaria artesanal perto de mim",
      resultUrl: "fornoegrao.com.br",
      resultTitle: "Forno & Grão · Padaria artesanal",
      resultText: "Pães de fermentação natural, doces de vitrine e café especial.",
      infoTitle: "Studio Lírio",
      infoRows: [
        ["Horário", "Ter a sáb · 9h às 19h"],
        ["Endereço", "Rua das Magnólias, 120"],
        ["Agendamento", "Pelo WhatsApp"],
      ] as [string, string][],
      infoStatus: "Informações sempre no ar",
      chatIn: "Oi! Vi o cardápio no site. Quero 2 marmitas de frango para as 12h.",
      chatOut: "Perfeito, anotado! Fica pronto às 11h50.",
    },
  },
  projects: {
    title: "Projetos",
    text: "Cada negócio tem um público diferente. Por isso, cada site tem uma identidade própria.",
    note: "Sites de demonstração que criei para mostrar como ficaria no seu segmento.",
    swipeHint: "Deslize para ver os outros",
    ptOnly: "",
    listLabel: "Lista de projetos",
    prev: "Projetos anteriores",
    next: "Próximos projetos",
    pause: "Pausar a passagem automática",
    play: "Retomar a passagem automática",
    comingSoon: "Em breve",
    thumbAlt: (name: string) => `Página inicial do site ${name}`,
    yourBusiness: "O seu negócio aqui",
    quote: "Pedir orçamento",
    nextTitle: "O seu pode ser o próximo",
    nextText: "Qualquer segmento, de qualquer lugar do Brasil",
  },
  how: {
    title: "Como funciona",
    text: "Do primeiro contato ao site no ar em até 7 dias.",
    items: [
      {
        title: "Você me conta sobre o negócio.",
        text: "Pelo WhatsApp, você manda as informações, fotos e logo. Não precisa entender nada de site.",
      },
      {
        title: "Eu monto e escrevo os textos.",
        text: "Crio o layout com a cara do seu negócio, pensado para o celular, com botão de WhatsApp.",
      },
      {
        title: "Você vê antes e pede ajustes.",
        text: "Mostro o site pronto por link. São até 2 rodadas de ajustes inclusas.",
      },
      {
        title: "Site no ar no seu endereço.",
        text: "Publico com o domínio .com.br no seu nome e o site começa a receber clientes.",
      },
    ],
  },
  guarantee: {
    title: "Você vê o site pronto antes de fechar.",
    text: "Monto uma prévia do seu site sem compromisso. Você só paga depois de aprovar. Se não gostar, não paga nada.",
  },
  about: {
    title: "Quem faz o seu site",
    paragraphs: [
      "Sou o Vitor, de Minas Gerais. Desenvolvo sites desde 2023 e hoje me dedico a criar sites para pequenos negócios de todo o Brasil.",
      "Eu mesmo faço tudo: escrevo os textos, monto o layout e coloco o site no ar. Você fala direto comigo, sem intermediário.",
    ],
    status: "Costuma responder rápido",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    emailLabel: "E-mail",
    copy: "Copiar",
    copied: "Copiado",
  },
  pricing: {
    title: "Preços",
    text: "Valor fechado, sem surpresa.",
    includes: "O que está incluso",
    button: "Quero este",
    note: "Não inclui loja virtual, sistema de agendamento, área de login ou fotografia profissional. Se precisar, peça um orçamento.",
    guarantee: "Você vê a prévia antes de pagar qualquer coisa.",
    seeAll: "Ver tudo que vem incluso",
    addonIncludes: "Inclui",
    faqLink: "Dúvidas sobre pagamento?",
  },
  faq: {
    title: "Dúvidas frequentes",
  },
  contact: {
    title: "Pronto para ser encontrado?",
    text: "Me chama no WhatsApp e me conta sobre o seu negócio. Eu respondo, faço algumas perguntas e em até 7 dias você recebe a prévia, sem compromisso.",
    buttonWhatsApp: "Falar no WhatsApp",
    buttonEmail: "Enviar um e-mail",
    orWhatsApp: "ou chame no WhatsApp",
  },
  footer: {
    tagline: "Sites para pequenos negócios · de Minas Gerais para todo o Brasil",
    email: "E-mail",
    whatsapp: "WhatsApp",
  },
};

export type Content = typeof pt;

const en: Content = {
  skipLink: "Skip to content",
  newTab: "(opens in a new tab)",
  newTabWhatsApp: "(opens WhatsApp in a new tab)",
  opensEmail: "(opens your email app)",
  nav: {
    label: "Main",
    items: [
      { id: "por-que", label: "Why a website" },
      { id: "projetos", label: "Projects" },
      { id: "como-funciona", label: "How it works" },
      { id: "precos", label: "Pricing" },
      { id: "duvidas", label: "FAQ" },
    ],
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  langSwitch: { short: "PT", label: "Ver em português", target: "pt" },
  cta: "Get my website",
  ctaShort: { whatsapp: "WhatsApp", email: "Email" },
  hero: {
    title: ["Your customer searched on Google.", "Did they find you or your competitor?"],
    text: "I create websites that earn trust, load fast on mobile and turn visitors into customers. For salons, restaurants, shops, clinics and other local businesses.",
    secondary: "See projects",
    facts: ["Ready in up to 7 days", "From $290", "See the preview before you pay"],
    scene: {
      query: "bakery near me",
      resultUrl: "fornoegrao.com",
      resultTitle: "Forno & Grão · Artisan bakery",
      resultText: "Open now · closes at 7pm · 48 Mill Street",
      otherTitle: "Another bakery",
      otherText: "No website · Instagram only",
      chat: "Hi! I saw your website. Do you still have sourdough today?",
      chatFrom: "New customer · from the website",
    },
  },
  why: {
    title: "Instagram alone isn't enough.",
    text: "Before buying or booking, customers do their research. If they can't find clear information, they go to someone who has it.",
    items: [
      {
        title: "Get found.",
        text: "A website helps your business show up when people search for what you offer in your area.",
      },
      {
        title: "Build trust.",
        text: "A well-made website shows your business is serious before the first conversation even starts.",
      },
      {
        title: "Don't depend on the algorithm.",
        text: "On Instagram, the platform decides who sees your posts. On your website, your information is always there.",
      },
      {
        title: "Fewer questions, more sales.",
        text: "Services, hours and address in one place. Customers reach out ready to buy.",
      },
    ],
    visual: {
      query: "artisan bakery near me",
      resultUrl: "fornoegrao.com",
      resultTitle: "Forno & Grão · Artisan bakery",
      resultText: "Sourdough bread, pastries and specialty coffee.",
      infoTitle: "Studio Lírio",
      infoRows: [
        ["Hours", "Tue to Sat · 9am to 7pm"],
        ["Address", "Rua das Magnólias, 120"],
        ["Booking", "Via WhatsApp"],
      ],
      infoStatus: "Information always online",
      chatIn: "Hi! I saw the menu on your website. I'd like 2 chicken lunch boxes for noon.",
      chatOut: "Perfect, noted! It'll be ready at 11:50.",
    },
  },
  projects: {
    title: "Projects",
    text: "Every business has a different audience. That's why every website has its own identity.",
    note: "Demo websites I built to show what yours could look like.",
    swipeHint: "Swipe to see the others",
    ptOnly: "Site in Portuguese",
    listLabel: "Project list",
    prev: "Previous projects",
    next: "Next projects",
    pause: "Pause automatic scrolling",
    play: "Resume automatic scrolling",
    comingSoon: "Coming soon",
    thumbAlt: (name: string) => `Homepage of the ${name} website`,
    yourBusiness: "Your business here",
    quote: "Get a quote",
    nextTitle: "Yours could be next",
    nextText: "Any industry, anywhere",
  },
  how: {
    title: "How it works",
    text: "From first contact to a live website in up to 7 days.",
    items: [
      {
        title: "You tell me about your business.",
        text: "By email or WhatsApp, you send your information, photos and logo. No website know-how needed.",
      },
      {
        title: "I build it and write the copy.",
        text: "I design a layout that fits your business, made for mobile, with clear contact buttons.",
      },
      {
        title: "You see it first and ask for changes.",
        text: "I send you the finished website as a link. Up to 2 rounds of revisions are included.",
      },
      {
        title: "Live on your own domain.",
        text: "I publish it on a domain registered in your name, and it starts welcoming customers.",
      },
    ],
  },
  guarantee: {
    title: "You see your finished website before you commit.",
    text: "I build a no-commitment preview of your website. You only pay once you approve it. If you don't like it, you don't pay anything.",
  },
  about: {
    title: "Who builds your website",
    paragraphs: [
      "I'm Vitor, from Minas Gerais, Brazil. I've been building websites since 2023 and I now focus on websites for small businesses.",
      "I do everything myself: I write the copy, design the layout and put the site live. You talk to me directly, in English, on Brazil time (UTC−3).",
    ],
    status: "Usually replies quickly",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    emailLabel: "Email",
    copy: "Copy",
    copied: "Copied",
  },
  pricing: {
    title: "Pricing",
    text: "Fixed price, no surprises.",
    includes: "What's included",
    button: "Choose this plan",
    note: "Doesn't include an online store, booking system, login area or professional photography. If you need any of these, ask for a quote.",
    guarantee: "You see the preview before you pay anything.",
    seeAll: "See everything that's included",
    addonIncludes: "Includes",
    faqLink: "Questions about payment?",
  },
  faq: {
    title: "Frequently asked questions",
  },
  contact: {
    title: "Ready to be found?",
    text: "Email me about your business. I'll reply, ask a few questions, and within 7 days you'll get a no-commitment preview.",
    buttonWhatsApp: "Chat on WhatsApp",
    buttonEmail: "Email me",
    orWhatsApp: "or chat on WhatsApp",
  },
  footer: {
    tagline: "Websites for small businesses · made in Brazil",
    email: "Email",
    whatsapp: "WhatsApp",
  },
};

export const content: Record<Lang, Content> = { pt, en };
