import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const ROUTES: Array<{ file: string; contentType: string; headerFile?: string }> = [
  { file: 'src/pages/llms.txt.ts', contentType: 'text/plain' },
  { file: 'src/pages/llms-full.txt.ts', contentType: 'text/plain' },
  { file: 'src/pages/ai-index.json.ts', contentType: 'application/json' },
  { file: 'src/pages/portfolio/[slug].md.ts', contentType: 'text/markdown' },
  { file: 'src/pages/lab/[slug].md.ts', contentType: 'text/markdown' },
  // The AI view markdown routes share one response builder, which sets the header.
  { file: 'src/pages/[...path].md.ts', contentType: 'text/markdown', headerFile: 'src/lib/ai-view/response.ts' },
  { file: 'src/pages/servicos/[slug].md.ts', contentType: 'text/markdown', headerFile: 'src/lib/ai-view/response.ts' },
  { file: 'src/pages/en/services/[slug].md.ts', contentType: 'text/markdown', headerFile: 'src/lib/ai-view/response.ts' },
  { file: 'src/pages/AGENTS.md.ts', contentType: 'text/markdown' },
  { file: 'src/pages/robots.txt.ts', contentType: 'text/plain' },
  { file: 'src/pages/sitemap.xml.ts', contentType: 'application/xml' },
];

describe('machine routes', () => {
  it.each(ROUTES)('$file declares $contentType', ({ file, contentType, headerFile }) => {
    if (headerFile) expect(readFileSync(file, 'utf8')).toContain('markdownResponse(');
    expect(readFileSync(headerFile ?? file, 'utf8')).toContain(contentType);
  });

  it.each(ROUTES)('$file opts out of prerendering', ({ file }) => {
    expect(readFileSync(file, 'utf8')).toContain('prerender = false');
  });

  it.each(ROUTES)('$file reads through the access layer only', ({ file }) => {
    expect(readFileSync(file, 'utf8')).not.toContain('getCollection(');
  });
});
