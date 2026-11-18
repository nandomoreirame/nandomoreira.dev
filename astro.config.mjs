import { satteri } from '@astrojs/markdown-satteri';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import { postReview } from './src/integrations/post-review.ts';
import terminalNoirPaper from './src/lib/code/themes/terminal-noir-paper.json' with { type: 'json' };
import terminalNoir from './src/lib/code/themes/terminal-noir.json' with { type: 'json' };
import { codeToolbar } from './src/lib/code/toolbar.ts';
import { externalLinks, lightboxImages, tableFrames } from './src/lib/markdown/post-plugins.ts';
import { SALES_DEV_HOST, SALES_HOST } from './src/lib/sales/host.ts';

export default defineConfig({
  site: 'https://nandomoreira.dev',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Icons are inlined as SVG at render time; nothing ships to the browser.
  // Only the icons used are bundled into the server build. The post reviewer
  // is a Dev Toolbar app: it registers on `astro dev` only (spec post-review).
  integrations: [icon(), postReview()],
  // One stylesheet request before first paint cost ~540 ms on mobile PageSpeed
  // (2026-10-09); inlined, the CSS arrives with the HTML.
  build: {
    inlineStylesheets: 'always',
    // Keep `/x/index.html`. The 'file' format (`/x.html`) broke every case whose
    // images live in public/<collection>/<slug>/: the static server found that
    // directory first, saw no index.html in it and answered 404 (2026-10-13).
    format: 'directory',
  },
  // One URL per page: /x/ answers 301 to /x, matching the sitemap and links.
  trailingSlash: 'never',
  // App Hosting ends TLS at its proxy and forwards plain HTTP. Astro trusts
  // X-Forwarded-Proto/Host only for these domains; without them it rebuilds the
  // request origin as http://, the form's https Origin never matches, and the
  // origin check answers 403 to every contact form post.
  security: {
    allowedDomains: [
      { hostname: 'nandomoreira-dev--nandomoreira-dev.us-east4.hosted.app', protocol: 'https' },
      { hostname: 'nandomoreira.dev', protocol: 'https' },
      { hostname: 'www.nandomoreira.dev', protocol: 'https' },
      // The sales pages' subdomain (sales-landing, REQ-005): without it the
      // form posted from there gets 403 from the origin check.
      { hostname: SALES_HOST, protocol: 'https' },
    ],
  },
  // `astro dev` answers the local sales host too (sales-landing): map
  // contrate.nandomoreira.local to ::1 in /etc/hosts and open it on :4321.
  server: { port: 4321, strictPort: true, allowedHosts: [SALES_DEV_HOST] },
  // Legacy /notas never made the production sitemap; these are courtesy 301s.
  // Declared here, not as pre-rendered pages: `Astro.redirect` in a pre-rendered
  // page cannot send a status, so it degrades to 200 plus a <meta refresh>.
  // Trade-off accepted: the pattern redirects any /notas/<slug>, including one
  // that never existed, so a typo gets a 301 to a 404 instead of a direct 404.
  // Validating the slug would mean a page under src/pages/notas/ again, which is
  // the shape that shipped broken; the path was never indexed, so the cost is nil.
  redirects: {
    '/serviços': '/servicos',
    '/notas': '/posts',
    '/notas/[slug]': '/[slug]',
    // The CV PDF took its career-folder name on 2026-11-14 (full-stack version).
    '/curriculo-fernando-moreira.pdf': '/CV-senior-fullstack-software-engineer-Fernando-Moreira-20261110.pdf',
    // The Setup page started at the URL of the 2018 post it replaced.
    '/apps-que-uso': '/setup',
    // Portuguese alias of /now, the canonical address of the directory.
    '/agora': '/now',
    // The MCP page moved on 2026-10-08; old links keep working.
    '/conectar': '/mcp',
    // The previous site's only extra route. Nothing replaced it.
    '/chat': '/',
    // The SaaS products moved from the lab to the portfolio on 2026-10-10.
    '/lab/bragstack': '/portfolio/bragstack',
    '/lab/bragstack.md': '/portfolio/bragstack.md',
    '/lab/croonos': '/portfolio/croonos',
    '/lab/croonos.md': '/portfolio/croonos.md',
    '/lab/mousai': '/portfolio/mousai',
    '/lab/mousai.md': '/portfolio/mousai.md',
    '/lab/portfoliosnap': '/portfolio/portfoliosnap',
    '/lab/portfoliosnap.md': '/portfolio/portfoliosnap.md',
    // Posts copied from the A's Code blog, removed on 2026-10-11: each old
    // address sends readers to its original on ascode.com.br.
    '/amazon-bedrock-estudo-pratico-saas': 'https://ascode.com.br/blog/amazon-bedrock-estudo-pratico-saas',
    '/brag-document-importancia-2026': 'https://ascode.com.br/blog/brag-document-importancia-2026',
    '/claude-code-cursor-workflow-nextjs16': 'https://ascode.com.br/blog/claude-code-cursor-workflow-nextjs16',
    '/como-criar-claude-project-produtivo': 'https://ascode.com.br/blog/como-criar-claude-project-produtivo',
    '/meu-stack-ferramentas-ia-2026': 'https://ascode.com.br/blog/meu-stack-ferramentas-ia-2026',
    '/o-futuro-do-desenvolvimento-web': 'https://ascode.com.br/blog/o-futuro-do-desenvolvimento-web',
    '/por-que-usar-skills-no-claude-code': 'https://ascode.com.br/blog/por-que-usar-skills-no-claude-code',
  },
  markdown: {
    // Post body, at build: images open in a popover lightbox like the case
    // pages, and external links get target=_blank and rel=nofollow
    // (src/lib/markdown/post-plugins.ts).
    processor: satteri({ hastPlugins: [lightboxImages(), externalLinks(), tableFrames()] }),
    // Terminal Noir's own Shiki port, copied in (theme-modes, REQ-007): both
    // variants as CSS variables, and global.css picks the one of the current
    // site theme. Every token is held to AA by code-contrast.test.ts here and by
    // tests/contrast.bats in Terminal Noir.
    shikiConfig: {
      themes: { dark: terminalNoir, light: terminalNoirPaper },
      defaultColor: false,
      // Raw and Copy icon actions on every block (src/lib/code/toolbar.ts).
      transformers: [codeToolbar()],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
