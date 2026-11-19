import { servicesFor } from './catalog';

export const approvedOfferTexts = (): string[] =>
  (['pt-BR', 'en'] as const).flatMap(locale =>
    servicesFor(locale).flatMap(service =>
      service.href ? (service.detail?.offerFacts ?? []).map(fact => fact.value) : [],
    ),
  );
