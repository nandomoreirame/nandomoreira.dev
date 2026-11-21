import { describe, expect, it } from 'vitest';
import { servicesFor } from '../../src/lib/sales/catalog';

const SERVICES = servicesFor('pt-BR').map(({ service }) => service);
import { serviceArtFor } from '../../src/lib/sales/service-art';

describe('service hero art', () => {
  it('covers the five services on sale', () => {
    expect(SERVICES).toHaveLength(5);
  });

  it('gives every service five distinct scenery motifs', () => {
    for (const service of SERVICES) {
      const { motifs } = serviceArtFor(service, 'pt-BR');
      expect(motifs).toHaveLength(5);
      expect(new Set(motifs).size).toBe(5);
      for (const motif of motifs) expect(motif).toMatch(/^lucide:[a-z-]+$/);
    }
  });

  it('labels each composition the same way in both locales', () => {
    for (const service of SERVICES) {
      const pt = serviceArtFor(service, 'pt-BR');
      const en = serviceArtFor(service, 'en');
      expect(pt.labels.length).toBeGreaterThan(0);
      expect(en.labels).toHaveLength(pt.labels.length);
      expect(en.motifs).toEqual(pt.motifs);
      for (const label of [...pt.labels, ...en.labels]) expect(label.trim()).not.toBe('');
    }
  });

  it('keeps the scenery icons apart from one service to the next', () => {
    const rings = SERVICES.map(service => serviceArtFor(service, 'en').motifs.at(-1));
    expect(new Set(rings).size).toBe(SERVICES.length);
  });
});

it('refuses a service with no detail page', () => {
  expect(() => serviceArtFor('blog', 'pt-BR')).toThrow(/No hero art/);
});
