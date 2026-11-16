import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// The homelab staging environment (https://site.home.nandomoreira.me) exists so the
// author can review drafts. These assertions keep the three ways it could go
// wrong from coming back: a production build (no drafts), secrets shipped to the
// homelab, and the container reachable around the reverse proxy.
const read = (path: string) => readFileSync(path, 'utf8');

describe('staging deploy', () => {
  it('builds the image in staging mode, the only build that serves drafts', () => {
    expect(read('deploy/staging/Dockerfile')).toMatch(/npm run build -- --mode staging/);
  });

  it('runs the server as a non-root user', () => {
    expect(read('deploy/staging/Dockerfile')).toMatch(/^USER node$/m);
  });

  it('publishes the container on loopback only, behind Caddy', () => {
    const compose = read('deploy/staging/compose.yml');
    expect(compose).toMatch(/- "127\.0\.0\.1:\$\{STAGING_PORT:-4321\}:8080"/);
    expect(compose).not.toMatch(/- "\d+:8080"/);
  });

  it('never copies env files or local build output to the homelab', () => {
    const script = read('scripts/deploy-staging.sh');
    for (const excluded of ['.env*', 'node_modules', 'dist', '.astro', '.git']) {
      expect(script).toContain(`--exclude '${excluded}'`);
    }
    expect(read('.dockerignore')).toMatch(/^\.env\*$/m);
  });

  it('keeps the staging host out of search indexes, proven by the header', () => {
    const script = read('scripts/deploy-staging.sh');
    expect(script).toMatch(/grep -i '\^x-robots-tag'/);
  });

  it('proves the deploy over HTTP and ends with a marker line', () => {
    const script = read('scripts/deploy-staging.sh');
    expect(script).toContain('STAGING DEPLOY PASSED');
    expect(script).toContain('-o ServerAliveInterval=15 -o ServerAliveCountMax=8');
  });

  it('serves the site and the sales landing under *.home.nandomoreira.me, over https', () => {
    const script = read('scripts/deploy-staging.sh');
    expect(script).toContain('DOMAIN="site.home.nandomoreira.me"');
    expect(script).toContain('SALES_DOMAIN="contrate.home.nandomoreira.me"');
    expect(script).toContain('https://$DOMAIN/');
    expect(script).not.toMatch(/http:\/\/\$(SALES_)?DOMAIN/);
    expect(read('deploy/staging/compose.yml')).toContain('hostname: site.home.nandomoreira.me');
  });

  it('never appends site blocks to the shared Caddyfile; it checks the matcher and stops', () => {
    const script = read('scripts/deploy-staging.sh');
    expect(script).not.toMatch(/>> "\$CADDYFILE"/);
    expect(script).toMatch(/grep -qE "\^\\s\*@\[a-z-\]\+ host \$D\$" "\$CADDYFILE"/);
    // The wildcard *.home.nandomoreira.me in Pi-hole already resolves every name.
    expect(script).not.toContain('pihole-FTL --config dns.hosts');
  });

  it('proves the sales landing over HTTP, not just a 200', () => {
    const script = read('scripts/deploy-staging.sh');
    expect(script).toContain('https://$SALES_DOMAIN/');
    expect(script).toContain('id="hero-title"');
  });
});
