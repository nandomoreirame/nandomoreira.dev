import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { Locale } from '../../src/lib/i18n/locale';
import Services from '../../src/pages/servicos/index.astro';
import EnServices from '../../src/pages/en/services/index.astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';

export const renderHub = async (locale: Locale = 'pt-BR'): Promise<string> =>
  (await AstroContainer.create()).renderToString(locale === 'en' ? EnServices : Services, {
    request: new Request(
      locale === 'en' ? 'https://nandomoreira.dev/en/services' : 'https://nandomoreira.dev/servicos',
    ),
  });

export const renderDetail = async (slug: string, locale: Locale = 'pt-BR') => {
  const en = locale === 'en';
  const base = en ? '/en/services' : '/servicos';
  const response = await (
    await AstroContainer.create()
  ).renderToResponse(en ? EnDetail : Detail, {
    params: { slug },
    request: new Request(`https://nandomoreira.dev${base}/${slug}`),
  });
  return { status: response.status, html: await response.text() };
};

export const renderAudit = async (locale: Locale = 'pt-BR'): Promise<string> =>
  (await renderDetail(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)).html;

export const section = (html: string, labelledBy: string): string =>
  html.match(new RegExp(`<section[^>]*aria-labelledby="${labelledBy}"[\\s\\S]*?</section>`))?.[0] ?? '';

export const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;
