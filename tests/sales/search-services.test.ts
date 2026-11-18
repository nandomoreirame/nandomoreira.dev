import { describe, expect, it } from 'vitest';
import { routeFor } from '../../src/lib/i18n/routes';
import type { Locale } from '../../src/lib/i18n/locale';
import { serviceAnchor, servicesFor } from '../../src/lib/sales/catalog';
import { englishSearchResponse } from '../../src/pages/en/search.json';
import { GET } from '../../src/pages/search.json';

type Item = { kind: string; path: string };
const servicePaths = async (response: Response) =>
  ((await response.json()) as Item[]).filter(item => item.kind === 'service').map(item => item.path);

const expectedPaths = (locale: Locale) => {
  const landingUrl = routeFor('/servicos', locale);
  return [
    landingUrl,
    ...servicesFor(locale).map(service => service.href ?? `${landingUrl}#${serviceAnchor(service.slug)}`),
  ];
};

describe('search index services', () => {
  it('lists the landing plus all 5 services on the main host, in both languages', async () => {
    expect(await servicePaths(await englishSearchResponse(true))).toEqual(expectedPaths('en'));
    expect(await servicePaths(await GET({} as never))).toEqual(expectedPaths('pt-BR'));
  });
});
