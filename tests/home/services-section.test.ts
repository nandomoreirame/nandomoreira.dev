import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/components/home/Services.astro';
import ServiceCards from '../../src/components/ui/ServiceCards.astro';
import { servicesFor } from '../../src/lib/sales/catalog';

const services = [
  {
    title: 'Tooling com agentes',
    description: 'Ferramental interno para times que usam agentes de código.',
    caseSlug: 'forja',
  },
];

const projects = [{ slug: 'forja', block: 'ai-tooling' as const }];

const render = async (component: unknown, props?: Record<string, unknown>) => {
  const container = await AstroContainer.create();
  return container.renderToString(component as never, props ? { props } : undefined);
};

describe('Services', () => {
  it('shows every service on sale, linked to its detail page', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await render(Services, { locale });
      const catalog = servicesFor(locale);
      expect(catalog).toHaveLength(5);
      expect(html.match(/data-home-service/g)).toHaveLength(5);
      for (const service of catalog) {
        expect(html).toContain(service.title);
        expect(html).toContain(`href="${service.href}"`);
      }
    }
  });

  it('drops the proof-case link', async () => {
    const html = await render(Services, {});
    expect(html).not.toContain('Ver o case que comprova');
    expect(html).not.toMatch(/href="\/(portfolio|lab)\//);
  });

  it('names each link after its service for screen readers', async () => {
    const html = await render(Services, {});
    for (const service of servicesFor('pt-BR')) {
      expect(html).toMatch(new RegExp(`Ver detalhes<span class="sr-only">[^<]*${service.title}`));
    }
  });

  it('adds no second primary call to action', async () => {
    const html = await render(Services, {});
    expect(html).not.toContain('bg-primary');
  });

  it('uses h3 for each service, under the section h2', async () => {
    const html = await render(Services, {});
    expect(html).toContain('<h2');
    expect(html).toContain('<h3');
  });

  it('gives the audit, first, two columns and every other service one', async () => {
    const html = await render(Services, {});
    const cards = [...html.matchAll(/<li[^>]*class="([^"]*)"[^>]*>[\s\S]*?<\/li>/g)];
    expect(cards).toHaveLength(5);
    expect(cards[0][0]).toContain(servicesFor('pt-BR')[0].title);
    expect(servicesFor('pt-BR')[0].service).toBe('ai-app-audit');
    expect(cards[0][1]).toMatch(/\bmd:col-span-2\b/);
    expect(cards[0][1]).toMatch(/\blg:col-span-2\b/);
    for (const card of cards.slice(1)) expect(card[1]).not.toContain('col-span');
  });

  it('uses a three-column grid at lg', async () => {
    const html = await render(Services, {});
    expect(html).toContain('lg:grid-cols-3');
  });
});

describe('shared ServiceCards', () => {
  it('is the card list of /sobre, while the home lists the sales catalog', () => {
    const home = readFileSync('src/components/home/Services.astro', 'utf8');
    const sobre = readFileSync('src/components/pages/AboutPage.astro', 'utf8');

    expect(home).not.toContain('ServiceCards');
    expect(home).toContain('ServiceGrid');
    expect(sobre).toContain('ServiceCards');
  });

  it('renders only the card list, with the shared proof link', async () => {
    const html = await render(ServiceCards, { services, projects });

    expect(html).toContain('href="/lab/forja"');
    expect(html).toContain('Ver o case que comprova');
    expect(html).toContain('lg:grid-cols-3');
    expect(html).not.toContain('O que eu faço por você');
    expect(html).not.toContain('Como posso ajudar');
  });
});
