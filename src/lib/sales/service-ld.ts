import type { Locale } from '../i18n/locale';
import type { ServiceDetail } from './catalog-schema';

interface Input {
  locale?: Locale;
  name: string;
  description: string;
  url: string;
}

/** schema.org Service for a sales page; serialised by serialiseJsonLd, never by hand. */
export const serviceLd = ({ name, description, url, locale = 'pt-BR' }: Input) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  inLanguage: locale,
  name,
  description,
  url,
  serviceType: name,
  areaServed: { '@type': 'Country', name: 'Brasil' },
  provider: { '@type': 'Person', name: 'Fernando Moreira', url: 'https://nandomoreira.dev' },
});

/** schema.org FAQPage from the same questions and answers rendered in the page. */
export const faqLd = (faq: ServiceDetail['faq'], locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: locale,
  mainEntity: faq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
