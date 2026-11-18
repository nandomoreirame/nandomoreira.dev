import { describe, expect, it } from 'vitest';
import {
  SALES_DEV_HOST,
  SALES_HOST,
  SALES_HOST_LIVE,
  SALES_STAGING_HOST,
  salesLink,
  salesPath,
  salesRouting,
  salesUrl,
} from '../../src/lib/sales/host';

const at = (url: string) => new URL(url);

describe('sales host retirement and audit redirects', () => {
  it('redirects contrate hosts and legacy audit paths with 301', () => {
    expect(salesRouting(at('https://contrate.nandomoreira.dev/'))).toEqual({
      redirect: 'https://nandomoreira.dev/servicos',
    });
    expect(salesRouting(at('https://contrate.nandomoreira.dev/en'))).toEqual({
      redirect: 'https://nandomoreira.dev/en/services',
    });
    expect(salesRouting(at('https://contrate.nandomoreira.dev/site-institucional?envio=ok'))).toEqual({
      redirect: 'https://nandomoreira.dev/servicos?envio=ok',
    });
    expect(salesRouting(at('https://nandomoreira.dev/auditoria-apps-ia'))).toEqual({
      redirect: '/servicos/auditoria-apps-ia',
    });
    expect(salesRouting(at('https://nandomoreira.dev/en/ai-app-audit'))).toEqual({
      redirect: '/en/services/ai-app-audit',
    });
    expect(salesPath('auditoria-apps-ia', false, 'pt-BR')).toBe('/servicos/auditoria-apps-ia');
    expect(salesUrl('ai-app-audit', false, 'en')).toBe('https://nandomoreira.dev/en/services/ai-app-audit');
  });

  it('is retired and names the old hosts', () => {
    expect(SALES_HOST_LIVE).toBe(false);
    expect(SALES_HOST).toBe('contrate.nandomoreira.dev');
    expect(SALES_DEV_HOST).toBe('contrate.nandomoreira.local');
    expect(SALES_STAGING_HOST).toBe('contrate.home.nandomoreira.me');
  });

  it('sends the old audit slug on the subdomain to its sub-page, keeping the query', () => {
    expect(salesRouting(at('https://contrate.nandomoreira.dev/auditoria-apps-ia/?x=1'))).toEqual({
      redirect: 'https://nandomoreira.dev/servicos/auditoria-apps-ia?x=1',
    });
  });

  it('lets the API, /go, the pixel and assets through on the retired hosts', () => {
    for (const host of ['https://contrate.nandomoreira.dev', 'https://contrate.home.nandomoreira.me']) {
      for (const path of [
        '/api/hire',
        '/go/contato/whatsapp',
        '/v.gif',
        '/_astro/x.css',
        '/servicos/projetos/mousai.webp',
      ]) {
        expect(salesRouting(at(`${host}${path}`)), `${host}${path}`).toBeUndefined();
      }
    }
  });

  it('redirects the dev and staging stand-ins to their own main host', () => {
    expect(salesRouting(at('http://contrate.nandomoreira.local:4321/'))).toEqual({
      redirect: 'http://localhost:4321/servicos',
    });
    expect(salesRouting(at('https://contrate.home.nandomoreira.me/'))).toEqual({
      redirect: 'https://site.home.nandomoreira.me/servicos',
    });
  });

  it('never touches the hub, other pages or the backend host', () => {
    for (const url of [
      'https://nandomoreira.dev/servicos',
      'https://nandomoreira.dev/servicos/auditoria-apps-ia',
      'https://nandomoreira.dev/contato',
      'https://nandomoreira.dev/en/services',
      'https://nandomoreira-dev--nandomoreira-dev.us-east4.hosted.app/auditoria-apps-ia',
    ]) {
      expect(salesRouting(at(url)), url).toBeUndefined();
    }
  });

  it('does not redirect English paths while English is unpublished', () => {
    expect(salesRouting(at('https://nandomoreira.dev/en/ai-app-audit'), false, false)).toBeUndefined();
  });

  it('links stay on the current host', () => {
    expect(salesLink(at('http://localhost:4321/'))).toBe('/servicos');
    expect(salesLink(at('https://nandomoreira.dev/'), 'auditoria-apps-ia', undefined, 'pt-BR')).toBe(
      '/servicos/auditoria-apps-ia',
    );
  });
});
