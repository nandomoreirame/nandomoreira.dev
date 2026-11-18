import { z } from 'zod';
import { serviceSchema, type SalesService } from './catalog-schema';

/** Same schema, identifiers and order as the source catalog; only copy and public slugs change. */
export const SALES_SERVICES_EN: readonly SalesService[] = z.array(serviceSchema).parse([
  {
    slug: 'ai-app-audit',
    service: 'ai-app-audit',
    icon: 'lucide:shield-check',
    title: 'Audit and repair for AI-built apps',
    summary:
      'Did your app start in an AI tool and turn fragile? I read the code, point out what can break or leak data and fix what matters.',
    audience: 'Anyone who shipped an app with AI help and needs to trust it before showing it to customers.',
    receives: [
      'A clear report of the risks found',
      'Fixes for the most serious flaws',
      'Tests that protect what was fixed',
      'A plan for what waits',
    ],
    href: '/en/services/ai-app-audit',
  },
  {
    slug: 'web-products',
    service: 'web-product',
    icon: 'lucide:layout-dashboard',
    title: 'Web products',
    summary: 'A system with login, sign-up and securely stored data, built as a real product and not as a prototype.',
    audience: 'Founders and teams with a platform or digital service to get off the ground.',
    receives: [
      'A logged-in area with login',
      'An admin panel',
      'Automated tests from day one',
      'Documented code that is yours',
    ],
    caseSlug: 'bragstack',
  },
  {
    slug: 'ai-data-automation',
    service: 'automation',
    icon: 'lucide:bot',
    title: 'AI, data and automation',
    summary:
      'Data pipelines and automations that clear repetitive work: spreadsheets that fill themselves, data that normalizes itself and routines that run alone.',
    audience: 'Businesses and teams that lose hours to spreadsheets, loose files and manual tasks.',
    receives: [
      'Integration between the tools you use',
      'Data cleaning and normalization',
      'Automatic reports',
      'Fewer manual errors',
    ],
    caseSlug: 'financial-normalization',
  },
  {
    slug: 'ai-governance',
    service: 'ai-governance',
    icon: 'lucide:scale',
    title: 'AI governance',
    summary:
      'Rules, method and verification to use coding agents safely: what the AI may handle alone, what needs review and how to prove it works.',
    audience: 'Teams that already code with AI and want control over quality and risk.',
    receives: [
      'A workflow with specs and tests',
      'Rules and limits for the agents',
      'Shared memory and context',
      'Independent review before delivery',
    ],
    caseSlug: 'amnesia-claude-code',
  },
  {
    slug: 'websites-stores',
    service: 'website',
    icon: 'lucide:app-window',
    title: 'Websites and online stores',
    summary:
      'Your business website, landing page, blog or online store, fast on mobile, built to be found on Google and with a direct way to reach you.',
    audience: 'Businesses, clinics and professionals who need a trustworthy presence online.',
    receives: ['Custom design', 'Built to be found on Google', 'Fast on mobile', 'Direct contact button'],
    caseSlug: 'encantos-brincantes',
  },
]);
