import { describe, expect, it } from 'vitest';
import { aboutPageRedirect } from '../../src/lib/i18n/about-redirects';

describe('legacy about page redirects', () => {
  it.each([
    ['/now', '/sobre/agora'],
    ['/en/now', '/en/about/now'],
    ['/en/setup?assinatura=ok', '/en/about/setup?assinatura=ok'],
    ['/en/now.md', '/en/about/now.md'],
    ['/en/setup/ia', '/en/about/setup/ia'],
    ['/sobre/now?ref=menu', '/sobre/agora?ref=menu'],
    ['/sobre/now.md', '/sobre/agora.md'],
    ['/sobre/now/ia', '/sobre/agora/ia'],
    ['/agora', '/sobre/agora'],
    ['/setup?assinatura=ok', '/sobre/setup?assinatura=ok'],
    ['/apps-que-uso', '/sobre/setup'],
    ['/now.md', '/sobre/agora.md'],
    ['/setup/ia', '/sobre/setup/ia'],
  ])('permanently redirects %s to %s', (source, destination) => {
    const response = aboutPageRedirect(new URL(source, 'https://nandomoreira.dev'));
    expect(response?.status).toBe(301);
    expect(response?.headers.get('location')).toBe(destination);
  });

  it.each(['/en/about/now', '/sobre/setup', '/api/now/preview/example'])('leaves %s alone', path => {
    expect(aboutPageRedirect(new URL(path, 'https://nandomoreira.dev'))).toBeUndefined();
  });
});
