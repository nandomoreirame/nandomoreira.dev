import { z } from 'zod';
import { CAREER_START_YEAR } from '../format/career-years';
import { serviceSchema, type SalesService } from './catalog-schema';

/** Same schema, identifiers and order as the source catalog; only copy and public slugs change. */
export const SALES_SERVICES_EN: readonly SalesService[] = z.array(serviceSchema).parse([
  {
    slug: 'ai-app-audit',
    service: 'ai-app-audit',
    icon: 'lucide:shield-check',
    title: 'Audit and repair for AI-built apps',
    summary:
      'Did your app start in an AI tool and turn fragile? I review the code and point out what can break or leak data. You decide whether to commission repairs.',
    audience: 'Anyone who shipped an app with AI help and needs to trust it before showing it to customers.',
    receives: [
      'A clear report of the risks found',
      'Priorities ranked by business impact',
      'Assessment walkthrough',
      'Separate repair proposal',
    ],
    href: '/en/services/ai-app-audit',
    detail: {
      hero: {
        title: 'The app works. That alone doesn’t tell you whether it’s secure.',
        lead: 'I review sign-in, data, credentials, payments and deployment. You get a written assessment, a walkthrough and a repair proposal if you want to proceed.',
        cta: 'Request an assessment for my app',
      },
      anatomy: [
        {
          title: 'Find the cause',
          text: 'I start with the failing workflow and who relies on it. I review code, configuration and logs using agreed access.',
          note: 'RPI research · causes and evidence',
        },
        {
          title: 'Agree on a plan',
          text: 'I explain what needs attention, what can wait and how we will know the fix worked.',
          note: 'RPI planning · scope and acceptance criteria',
        },
        {
          title: 'Fix with tests',
          text: 'If a test can reproduce the failure, I capture it before changing the code. Then I verify the fix and the workflows it might affect.',
          note: 'RPI implementation · tests and code review',
        },
        {
          title: 'Verify before release',
          text: 'I verify in a test environment, agree on the release and prepare a rollback. Then I check affected workflows in production.',
          note: 'Delivery · evidence and operating instructions',
        },
      ],
      fit: [
        {
          title: 'One fix breaks another screen',
          text: 'You have fixed the same thing more than once and can no longer predict what will break.',
        },
        {
          title: 'Failures affect the business',
          text: 'Customers cannot sign in, payments are missing or your team goes back to spreadsheets when the app fails.',
        },
        {
          title: 'The app holds real data',
          text: 'You need to know whether each person can see only the data they are allowed to access.',
        },
        {
          title: 'Releases feel risky',
          text: 'Only one person knows how to release a change and nobody is sure how to roll it back.',
        },
      ],
      included: [
        {
          title: 'Security and data',
          text: 'I review sign-in, server and database permissions, and how credentials and other sensitive data are stored.',
        },
        {
          title: 'Infrastructure',
          text: 'I review hosting, configuration and logs. I assess backups and how to recover the service after a failed release.',
        },
        {
          title: 'Tests and code quality',
          text: 'I identify untested critical workflows and parts of the code that make changes expensive or unpredictable.',
        },
        {
          title: 'Report and proposal',
          text: 'You get evidence, priorities ranked by business impact and a separate proposal for repairs.',
        },
      ],
      addons: [
        {
          title: 'Priority fixes',
          text: 'I implement approved changes and show the tests and checks behind each delivery.',
        },
        {
          title: 'Release and recovery',
          text: 'I can set up a test environment, automated releases and rollback and recovery procedures.',
        },
        {
          title: 'Ongoing support',
          text: 'I can continue improving the app and monitor the failures that matter to your business.',
        },
      ],
      underTheHood: [
        `I lead the engagement as a senior software developer, from the first conversation through delivery review. I have built software professionally since ${CAREER_START_YEAR}. My RPI workflow splits the work into research, planning and implementation, with review and evidence at delivery.`,
        'My coding agents help read code, organize findings and review changes. I verify their conclusions, review the code and own the technical decisions. We agree on access and data handling before work starts.',
      ],
      faq: [
        {
          question: 'What should I say about the issue?',
          answer:
            'Tell me what should happen, what happens today and who is affected. Include the platform if you know it. On the initial call we agree on the assessment scope and fee.',
        },
        {
          question: 'Will my app need a rewrite?',
          answer:
            'The findings guide that decision. I preserve working flows and propose rewriting only if the findings justify the cost and risk.',
        },
        {
          question: 'How can I share access?',
          answer:
            'Send a description of the problem through the form. We can then arrange read-only access by invitation or through a secure channel. We revoke access at the end.',
        },
        {
          question: 'Are repairs included in the assessment?',
          answer:
            'The assessment is a paid engagement with its own scope. Once you have the report, you decide which fixes to commission.',
        },
        {
          question: 'Can I apply the assessment fee to repairs?',
          answer:
            'The fee is credited on the first invoice if repairs start within 60 days of report delivery. The credit is capped at the invoice total and is not a refund.',
        },
      ],
      offerFacts: [
        {
          label: 'Starting at',
          value: 'R$ 5,900, with the exact fee agreed on the first call before any access is shared.',
        },
        {
          label: 'Typical timeline',
          value: 'Usually 5 business days after payment and read-only access for a single-repository app.',
        },
        {
          label: 'Repair credit',
          value:
            '100% of the fee is credited on the first repair invoice if work starts within 60 days of report delivery.',
        },
      ],
      workflow: [
        {
          title: 'Initial call',
          text: 'We have a free 30-minute call to understand the app and agree on the scope and fee.',
        },
        {
          title: 'Proposal and acceptance',
          text: 'You get a proposal with the timeline and deliverables. Full payment is due on acceptance, before access.',
        },
        {
          title: 'Access and review',
          text: 'We arrange read-only access and an NDA if requested. App builders include Lovable, Replit, Cursor, Bolt, v0 and Claude Code.',
        },
        {
          title: 'Report and walkthrough',
          text: 'You get a report with evidence and priorities and a 45 to 60 minute walkthrough. We revoke access at the end.',
        },
      ],
      excluded: ['Penetration testing', 'A full cloud cost review', 'Code repairs'],
      stages: [
        { title: 'Assessment', text: 'A report, walkthrough and separate repair proposal.' },
        {
          title: 'Repairs',
          text: 'You choose which changes to commission. You can also take the report to someone else.',
        },
        { title: 'Ongoing support', text: 'Optional monthly support to monitor issues and make improvements.' },
      ],
    },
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
