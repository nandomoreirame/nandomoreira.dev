import { EN_PUBLISHED } from '../i18n/live';
import { servicesFor } from '../sales/catalog';
import { absoluteUrl } from './urls';

/** Machine indexes use English copy and link to an available language. */
export const serviceIndexEntries = (site: URL) => {
  const portuguesePaths = new Map(servicesFor('pt-BR').map(service => [service.service, service.href]));

  return servicesFor('en').flatMap(({ service, title, summary, href }) => {
    const path = EN_PUBLISHED ? href : portuguesePaths.get(service);
    return path ? [{ title, summary, url: absoluteUrl(site, path) }] : [];
  });
};

export const serviceIndexLinks = (site: URL): string[] =>
  serviceIndexEntries(site).map(({ title, summary, url }) => `- [${title}](${url}): ${summary}`);
