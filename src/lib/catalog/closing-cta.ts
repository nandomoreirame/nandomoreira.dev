import type { Locale } from '../i18n/locale';
import type { CatalogCollection } from './groups';

/** Pages that close with a call to action in the page's own context. */
export type ClosingCtaPage = CatalogCollection | 'sobre' | 'mcp' | 'now' | 'services' | 'audit';

interface ClosingCtaCopy {
  eyebrow: string;
  title: string;
  text: string;
  button: string;
  /** Sends to the sales landing instead of /contato. */
  toServices?: boolean;
  /** Opens the quote dialog as the only action on the services landing. */
  quoteOnly?: boolean;
  /** Preselects this service in the quote dialog (quote-only cards). */
  quoteService?: string;
}

/** The card /portfolio and /sobre share, with the sales landing's own promise. */
const SERVICES_CTA: ClosingCtaCopy = {
  eyebrow: 'Próximo passo',
  title: 'Precisa de um site, loja ou sistema?',
  text: 'Cada serviço diz o que é, para quem serve e o que você recebe. Escolha pelo que você quer resolver e peça seu orçamento.',
  button: 'Ver os serviços',
  toServices: true,
};

const SERVICES_PAGE_CTA: ClosingCtaCopy = {
  eyebrow: 'Próximo passo',
  title: 'Vamos conversar sobre o seu projeto?',
  text: 'Quem atende é quem constrói, sem intermediário. Você conta o que precisa e eu te digo o caminho mais simples.',
  button: 'Pedir orçamento',
  quoteOnly: true,
};

/** The audit detail page closes on the diagnosis, with the free first conversation (A-05). */
const AUDIT_PAGE_CTA: ClosingCtaCopy = {
  eyebrow: 'Próximo passo',
  title: 'Quer saber se o seu app está pronto para crescer?',
  text: 'A primeira conversa leva 30 minutos e não tem custo. Eu digo se o diagnóstico cabe no seu app antes de qualquer acesso.',
  button: 'Pedir o diagnóstico do meu app',
  quoteOnly: true,
  quoteService: 'ai-app-audit',
};

/** Closing call to action (REQ-007 for the listings); copy approved in the spec, the rest per page. */
export const CLOSING_CTA: Record<ClosingCtaPage, ClosingCtaCopy> = {
  portfolio: SERVICES_CTA,
  lab: {
    eyebrow: 'Próximo passo',
    title: 'Tem um problema parecido no seu fluxo?',
    text: 'Boa parte destas ferramentas nasceu de uma dor minha. Se a sua é parecida, me conta.',
    button: 'Vamos conversar',
  },
  sobre: SERVICES_CTA,
  services: SERVICES_PAGE_CTA,
  audit: AUDIT_PAGE_CTA,
  mcp: {
    eyebrow: 'Próximo passo',
    title: 'Quer o seu produto conversando com agentes de IA?',
    text: 'Montei este servidor MCP para o meu site. Se você quer algo assim no seu produto, me conta o que ele precisa expor.',
    button: 'Vamos conversar',
  },
  now: {
    eyebrow: 'Próximo passo',
    title: 'Algo daqui tem a ver com você?',
    text: 'Se o que estou fazendo agora conversa com um projeto seu, me chama.',
    button: 'Vamos conversar',
  },
};

const SERVICES_CTA_EN: ClosingCtaCopy = {
  eyebrow: 'Next step',
  title: 'Need a site, store or system?',
  text: 'Each service says what it is, who it is for and what you get. Pick by what you want to solve and ask for your quote.',
  button: 'See the services',
  toServices: true,
};

const SERVICES_PAGE_CTA_EN: ClosingCtaCopy = {
  eyebrow: 'Next step',
  title: 'Let’s talk about your project.',
  text: 'You work directly with the person who builds it. Tell me what you need, and I’ll suggest the simplest path.',
  button: 'Request a quote',
  quoteOnly: true,
};

const AUDIT_PAGE_CTA_EN: ClosingCtaCopy = {
  eyebrow: 'Next step',
  title: 'Want to know if your app is ready to grow?',
  text: 'The first conversation takes 30 minutes at no cost. I tell you whether the assessment fits your app before any access.',
  button: 'Request an assessment for my app',
  quoteOnly: true,
  quoteService: 'ai-app-audit',
};

const CLOSING_CTA_EN: Record<ClosingCtaPage, ClosingCtaCopy> = {
  portfolio: SERVICES_CTA_EN,
  lab: {
    eyebrow: 'Next step',
    title: 'Got a similar problem in your flow?',
    text: 'Most of these tools came from a pain of my own. If yours is similar, tell me.',
    button: "Let's talk",
  },
  sobre: SERVICES_CTA_EN,
  services: SERVICES_PAGE_CTA_EN,
  audit: AUDIT_PAGE_CTA_EN,
  mcp: {
    eyebrow: 'Next step',
    title: 'Want your product talking to AI agents?',
    text: 'I built this MCP server for my site. If you want something like it in your product, tell me what it needs to expose.',
    button: "Let's talk",
  },
  now: {
    eyebrow: 'Next step',
    title: 'Does something here relate to you?',
    text: 'If what I am doing now speaks to a project of yours, reach out.',
    button: "Let's talk",
  },
};

/** Closing CTA copy for a page, by locale. */
export const closingCta = (page: ClosingCtaPage, locale: Locale = 'pt-BR'): ClosingCtaCopy =>
  (locale === 'en' ? CLOSING_CTA_EN : CLOSING_CTA)[page];
