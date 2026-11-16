import { describe, expect, it } from 'vitest';
import { originAllowed, originsFromEnv } from '../../src/lib/security/origin';

describe('origin', () => {
  it('Origin fora da allowlist é recusado', () => {
    expect(originAllowed('https://evil.example', ['https://nandomoreira.dev'])).toBe(false);
  });

  it('Origin ausente é aceito', () => {
    expect(originAllowed(null, ['https://nandomoreira.dev'])).toBe(true);
    expect(originAllowed('https://nandomoreira.dev', ['https://nandomoreira.dev'])).toBe(true);
  });
});

describe('default allowed origins', () => {
  it('accepts the homelab staging site and sales landing over https', () => {
    const allowed = originsFromEnv({});
    expect(originAllowed('https://site.home.nandomoreira.me', allowed)).toBe(true);
    expect(originAllowed('https://contrate.home.nandomoreira.me', allowed)).toBe(true);
  });

  it('drops the old .home name, which now only redirects', () => {
    expect(originAllowed('http://nandomoreira.home', originsFromEnv({}))).toBe(false);
  });

  it('lets ALLOWED_ORIGINS replace the list', () => {
    expect(originsFromEnv({ ALLOWED_ORIGINS: 'https://a.example, https://b.example' })).toEqual([
      'https://a.example',
      'https://b.example',
    ]);
  });
});
