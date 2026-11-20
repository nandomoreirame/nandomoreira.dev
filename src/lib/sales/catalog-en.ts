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
      labels: {
        included: 'What I assess',
        excluded: 'What the assessment excludes',
        potentialLead: 'The assessment exists so you decide with information, before you hire any repair.',
      },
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
          text: 'A short call so I can understand the app and say whether the assessment fits.',
          icon: 'lucide:message-circle',
          points: [
            '30 minutes, at no cost.',
            'I say whether it fits, the size and the fee.',
            'Scope and deadline in writing.',
          ],
          summary: 'You know what is included before you pay.',
        },
        {
          title: 'Proposal and acceptance',
          text: 'You get the proposal, and work starts only after you accept.',
          icon: 'lucide:file-text',
          points: [
            'A proposal with the timeline and deliverables.',
            'Full payment for the assessment before access.',
            'A confidentiality agreement, if you ask.',
          ],
          summary: 'Nothing starts before you accept.',
        },
        {
          title: 'Access and review',
          text: 'I review the app with only the access the assessment needs.',
          icon: 'lucide:scan-search',
          points: [
            'Read-only access.',
            'Login, data, keys, payments and publishing.',
            'Apps built with Lovable, Replit, Cursor, Bolt, v0 or Claude Code.',
          ],
          summary: 'I only read. I change nothing in your app.',
        },
        {
          title: 'Report and walkthrough',
          text: 'I deliver the report and walk through the priorities in a dedicated call.',
          icon: 'lucide:clipboard-check',
          points: [
            'A written report with evidence and priorities.',
            'A 45 to 60 minute walkthrough.',
            'Access revoked at the end.',
          ],
          summary: 'The report is yours, even if someone else does the repair.',
        },
      ],
      // Draft reasons, pending Lex review (A-08).
      excluded: [
        {
          icon: 'lucide:shield-off',
          title: 'Penetration testing',
          text: 'I read the code and the configuration, without simulated attacks. For that, hire a security team.',
        },
        {
          icon: 'lucide:receipt',
          title: 'A full cloud cost review',
          text: 'Your whole cloud bill stays outside the assessment. For that, get a dedicated cost review.',
        },
        {
          icon: 'lucide:wrench',
          title: 'Code repairs',
          text: 'The assessment delivers the report, not the repairs. Repairs are a separate contract, and the report is yours even if someone else does them.',
        },
      ],
      stages: [
        {
          title: 'Assessment',
          text: 'Before any repair, I understand what was built.',
          icon: 'lucide:scan-search',
          deliverables: [
            'A written report with evidence',
            'Risks ranked by severity',
            'Priorities by business impact',
            'A walkthrough of the assessment',
            'A separate repair proposal',
            'A report you can take to someone else',
          ],
        },
        {
          title: 'Repairs',
          text: 'Only what you approve goes in.',
          icon: 'lucide:wrench',
          deliverables: [
            'Repairs only for approved items',
            'Tests that cover each repair',
            'Publishing agreed with you',
            'A prepared rollback path',
            'Evidence of what changed',
            'Assessment credit if repair starts within 60 days',
          ],
        },
        {
          title: 'Ongoing support',
          text: 'Once the app is live, someone still needs to watch it.',
          icon: 'lucide:activity',
          deliverables: [
            'Incident fixes',
            'Dependency updates',
            'Small improvements',
            'A report of what was done in the period',
            'Offered only after a repair engagement',
          ],
        },
      ],
      deliverables: [
        'A written report in plain language.',
        'Findings with evidence: file, snippet and steps to reproduce.',
        'Severity and priority by business impact.',
        'A list of what can wait.',
        'A 45 to 60 minute walkthrough.',
        'A separate repair proposal.',
        'A report that is yours to take wherever you want.',
        'Assessment credit toward the repair within 60 days.',
      ],
      potential: [
        {
          icon: 'lucide:message-circle',
          title: 'Free conversation',
          text: 'In 30 minutes I tell you whether the assessment fits your app.',
        },
        {
          icon: 'lucide:receipt-text',
          title: 'Price and deadline before access',
          text: 'You get the price and deadline in writing before I touch your code.',
        },
        {
          icon: 'lucide:badge-check',
          title: 'Credit toward the repair',
          text: 'The assessment fee comes off the repair if it starts within 60 days.',
        },
      ],
    },
  },
  {
    slug: 'web-systems',
    service: 'web-product',
    icon: 'lucide:layout-dashboard',
    title: 'Web systems',
    summary: 'A system with login, sign-up and securely stored data, built as a real product and not as a prototype.',
    audience: 'Founders and teams with a platform or digital service to get off the ground.',
    receives: [
      'A logged-in area with login',
      'An admin panel',
      'Automated tests from day one',
      'Documented code that is yours',
    ],
    caseSlug: 'operations-console',
    href: '/en/services/web-systems',
    // Draft copy, pending Lex review (D-01)
    detail: {
      hero: {
        title: "A web system with sign-in and data, built to last.",
        lead: "I start by planning what the first version needs. Then I build it in parts, with tests, and hand over the code and accounts in your name.",
        cta: "Talk about my web system"
      },
      labels: {
        included: "What the design covers",
        excluded: "What the project excludes",
        potentialLead: "The design helps you understand what you will build before you invest in development."
      },
      fit: [
        {
          title: "The spreadsheet became the system",
          text: "Work depends on data scattered across spreadsheets."
        },
        {
          title: "The prototype needs real customers",
          text: "What worked in a demo needs to hold up in daily use."
        },
        {
          title: "Access by role",
          text: "Each person needs to see only the data they have access to."
        },
        {
          title: "Code is hard to maintain",
          text: "The team has trouble changing the existing system."
        }
      ],
      included: [
        {
          title: "Screens and rules",
          text: "I describe the screens and business rules."
        },
        {
          title: "Data and permissions",
          text: "I define the data and who can access it."
        },
        {
          title: "First version",
          text: "We agree on what needs to be ready first."
        },
        {
          title: "Build proposal",
          text: "The proposal includes a price and schedule."
        }
      ],
      workflow: [
        {
          title: "First conversation",
          text: "Tell me what the system should handle.",
          icon: "lucide:messages-square",
          points: [
            "30 minutes, at no cost."
          ],
          summary: "You leave the conversation knowing the next step."
        },
        {
          title: "Design and scope",
          text: "We define the first version.",
          icon: "lucide:clipboard-list",
          points: [
            "Screens and rules",
            "Data and permissions"
          ],
          summary: "We define the work before development."
        },
        {
          title: "Build in parts",
          text: "You follow progress in a test environment.",
          icon: "lucide:hammer",
          points: [
            "Test environment",
            "Automated tests"
          ],
          summary: "I build and verify the work in parts."
        },
        {
          title: "Launch and handover",
          text: "I hand over the code, accounts and instructions.",
          icon: "lucide:check-circle",
          points: [
            "Documented code",
            "Operating instructions"
          ],
          summary: "You get instructions for operating the system."
        }
      ],
      stages: [
        {
          title: "Design",
          text: "We define the work before development.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Screens and rules",
            "Data and permissions"
          ]
        },
        {
          title: "Development",
          text: "I build and verify the work in parts.",
          icon: "lucide:hammer",
          deliverables: [
            "Test environment",
            "Automated tests"
          ]
        },
        {
          title: "Follow-up",
          text: "You get instructions for operating the system.",
          icon: "lucide:check-circle",
          deliverables: [
            "Documented code",
            "Operating instructions"
          ]
        }
      ],
      deliverables: [
        "Signed-in area",
        "Admin panel",
        "Automated tests from the start",
        "Documented code",
        "Test environment",
        "Agreed launch plan",
        "Operating instructions",
        "Code and accounts in your name"
      ],
      potential: [
        {
          title: "Free first conversation",
          text: "Tell me what you need to solve.",
          icon: "lucide:messages-square"
        },
        {
          title: "Scope before code",
          text: "The first version has a defined scope.",
          icon: "lucide:list-checks"
        },
        {
          title: "You own the code",
          text: "The handover includes the system accounts.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Native app",
          text: "Apps for mobile app stores are outside the scope.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Content production",
          text: "You supply the product text and images.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Daily operation",
          text: "Your team operates the system after handover.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "operations-console",
        "seu-atelie-aqui"
      ],
      underTheHood: [
        "I lead the conversation and build the system. I use tests and code review to verify each delivery."
      ],
      faq: [
        {
          question: "How much should I define upfront?",
          answer: "Bring the problem. The design phase defines the first version."
        },
        {
          question: "Will I own the code?",
          answer: "Yes. The code and accounts are in your name."
        },
        {
          question: "How much does it cost?",
          answer: "I give you a fixed price for design after our first conversation. The construction proposal follows design."
        },
        {
          question: "Can we start small?",
          answer: "Yes. We can start with the workflow that most needs to move out of the spreadsheet."
        }
      ]
    },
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
    href: '/en/services/ai-data-automation',
    // Draft copy, pending Lex review (D-01)
    detail: {
      hero: {
        title: "Less manual work. More routines that run on their own.",
        lead: "I map today’s repetitive work, help choose the first routine worth automating, and deliver it running with real data, tests and instructions.",
        cta: "Talk about automation"
      },
      labels: {
        included: "What the mapping covers",
        excluded: "What the automation excludes",
        potentialLead: "Mapping helps you choose the first routine worth automating."
      },
      fit: [
        {
          title: "Copying between tools",
          text: "Your team spends hours transferring the same data."
        },
        {
          title: "Files in different formats",
          text: "Each source needs a manual adjustment."
        },
        {
          title: "Late reports",
          text: "Preparing the data delays delivery."
        },
        {
          title: "Manual errors",
          text: "A typing or copying error costs time and money."
        }
      ],
      included: [
        {
          title: "Current workflow",
          text: "I record how the work happens today."
        },
        {
          title: "Integrations",
          text: "I identify which tools need to exchange data."
        },
        {
          title: "Data risks",
          text: "I identify where to validate inputs and outputs."
        },
        {
          title: "First automation",
          text: "We define the scope and price of the first routine."
        }
      ],
      workflow: [
        {
          title: "First conversation",
          text: "Show me the routine that takes the most time.",
          icon: "lucide:messages-square",
          points: [
            "30 minutes, at no cost."
          ],
          summary: "You leave the conversation knowing the next step."
        },
        {
          title: "Mapping",
          text: "We review the workflow and its data sources.",
          icon: "lucide:clipboard-list",
          points: [
            "Current workflow",
            "Scope of the first routine"
          ],
          summary: "We record inputs, outputs and checks."
        },
        {
          title: "First routine",
          text: "We verify the result with a controlled sample of real data.",
          icon: "lucide:hammer",
          points: [
            "Integrations",
            "Routine tests"
          ],
          summary: "I integrate the tools and verify the data."
        },
        {
          title: "Delivery and follow-up",
          text: "I deliver the routine with instructions and failure alerts.",
          icon: "lucide:check-circle",
          points: [
            "Operating instructions",
            "Routine failure alerts"
          ],
          summary: "You get instructions and know when to act."
        }
      ],
      stages: [
        {
          title: "Mapping",
          text: "We record inputs, outputs and checks.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Current workflow",
            "Scope of the first routine"
          ]
        },
        {
          title: "First routine",
          text: "I integrate the tools and verify the data.",
          icon: "lucide:hammer",
          deliverables: [
            "Integrations",
            "Routine tests"
          ]
        },
        {
          title: "Follow-up",
          text: "You get instructions and know when to act.",
          icon: "lucide:check-circle",
          deliverables: [
            "Operating instructions",
            "Routine failure alerts"
          ]
        }
      ],
      deliverables: [
        "Integration between tools",
        "Data processing and normalization",
        "Automated reports",
        "Fewer manual errors",
        "Routine tests",
        "Instructions for automatic and manual steps",
        "Routine failure alerts"
      ],
      potential: [
        {
          title: "Free first conversation",
          text: "Show me where work gets stuck.",
          icon: "lucide:messages-square"
        },
        {
          title: "Automation by routine",
          text: "Mapping helps you choose where to start.",
          icon: "lucide:list-checks"
        },
        {
          title: "Data validation",
          text: "Tests help find failures in the routine.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Full data history",
          text: "Cleaning the entire history at once is outside the scope.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Licenses",
          text: "You handle tool licenses.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Decisions without review",
          text: "AI decisions need human review.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "financial-normalization",
        "data-insights-platform",
        "job-radar"
      ],
      underTheHood: [
        "I follow the workflow from data sources to operating instructions. I verify inputs and outputs with tests."
      ],
      faq: [
        {
          question: "Will I need to replace my tools?",
          answer: "I start by mapping the tools you already use."
        },
        {
          question: "Can we start with one routine?",
          answer: "Yes. Mapping helps define that scope."
        },
        {
          question: "How much does it cost?",
          answer: "I give you a fixed price for mapping after our first conversation. The first routine gets a fixed price after mapping."
        },
        {
          question: "How will I find out about failures?",
          answer: "The handover includes alerts if the routine fails and instructions for responding."
        }
      ]
    },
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
    caseSlug: 'ai-dev-framework',
    href: '/en/services/ai-governance',
    // Draft copy, pending Lex review (D-01)
    detail: {
      hero: {
        title: "Your team already codes with AI. Now prove the code works.",
        lead: "With your team, I define what agents handle alone, what needs review, and which checks block faulty work. I use specifications and tests.",
        cta: "Talk about AI governance"
      },
      labels: {
        included: "What the discovery phase covers",
        excluded: "What governance excludes",
        potentialLead: "Discovery helps the team agree on how to review and verify agents’ work."
      },
      fit: [
        {
          title: "Unreviewed code",
          text: "An agent delivers changes that nobody has reviewed."
        },
        {
          title: "Weakened tests",
          text: "An agent changes a test until it passes."
        },
        {
          title: "Different setups across the team",
          text: "Everyone configures AI differently."
        },
        {
          title: "Deliveries without evidence",
          text: "The team struggles to show what an agent did."
        }
      ],
      included: [
        {
          title: "Current workflow",
          text: "I review how the team uses AI today."
        },
        {
          title: "Proposed rules",
          text: "We define limits on autonomy and points for review."
        },
        {
          title: "Tests and evidence",
          text: "I outline how to verify and record deliveries."
        },
        {
          title: "Team workshop",
          text: "The team practices the method together."
        }
      ],
      workflow: [
        {
          title: "First conversation",
          text: "Tell me how the team uses AI today.",
          icon: "lucide:messages-square",
          points: [
            "30 minutes, at no cost."
          ],
          summary: "You leave the conversation knowing the next step."
        },
        {
          title: "Discovery",
          text: "We review the workflow and which steps need checks.",
          icon: "lucide:clipboard-list",
          points: [
            "Map of the current workflow",
            "Proposed rules"
          ],
          summary: "We understand the workflow and agree on rules with the team."
        },
        {
          title: "Workshop",
          text: "The team practices the method.",
          icon: "lucide:hammer",
          points: [
            "Practice with the proposed rules",
            "Examples of tests and evidence"
          ],
          summary: "The team uses the workshop to refine the rules."
        },
        {
          title: "Delivery",
          text: "I hand over the method and implement it in the repository if commissioned.",
          icon: "lucide:check-circle",
          points: [
            "Rules document",
            "Review checklist",
            "Repository rollout if commissioned"
          ],
          summary: "The team gets instructions for applying the method."
        }
      ],
      stages: [
        {
          title: "Discovery",
          text: "We understand the workflow and agree on rules with the team.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Map of the current workflow",
            "Proposed rules"
          ]
        },
        {
          title: "Repository rollout",
          text: "If commissioned, I add the rules and checks to the repository.",
          icon: "lucide:hammer",
          deliverables: [
            "Agent rules",
            "Delivery checks"
          ]
        },
        {
          title: "Follow-up",
          text: "The team gets instructions for applying the method.",
          icon: "lucide:check-circle",
          deliverables: [
            "Rules document",
            "Review checklist"
          ]
        }
      ],
      deliverables: [
        "Workflow with specifications and tests",
        "Rules and limits for agents",
        "Shared memory and context",
        "Independent review before delivery",
        "Rules document and checklist",
        "Instructions for proving each delivery"
      ],
      potential: [
        {
          title: "Free first conversation",
          text: "Show me where reviews fall short today.",
          icon: "lucide:messages-square"
        },
        {
          title: "Shared rules",
          text: "The team agrees on which tasks agents can handle.",
          icon: "lucide:list-checks"
        },
        {
          title: "Evidence for each delivery",
          text: "The team records what it checked before delivery.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Tool licenses",
          text: "Your team handles AI tool licenses.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Model training",
          text: "The work covers how the team uses its agents.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Security audit",
          text: "A product security audit is a separate service.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "ai-dev-framework",
        "forja"
      ],
      underTheHood: [
        "I lead discovery and the workshop. I use specifications, tests and independent review to record how each delivery was verified."
      ],
      faq: [
        {
          question: "Will we need to switch tools?",
          answer: "We start with the tools and workflow your team already uses."
        },
        {
          question: "Is rollout included?",
          answer: "You can commission it after discovery."
        },
        {
          question: "How much does it cost?",
          answer: "I give you a fixed price for discovery after our first conversation."
        },
        {
          question: "Does the team help set it up?",
          answer: "Yes. The workshop helps the team practice and refine the rules."
        }
      ]
    },
  },
  {
    slug: 'websites-stores',
    service: 'website',
    icon: 'lucide:app-window',
    title: 'Websites, blogs and online stores',
    summary:
      'Your business website, landing page, blog or online store, fast on mobile, built to be found on Google or by AI agents, and with a direct way to reach you.',
    audience: 'Businesses, clinics and professionals who need a professional, trustworthy presence online.',
    receives: ['Custom design', 'Built to be found on Google', 'Fast on mobile', 'Direct contact button'],
    caseSlug: 'encantos-brincantes',
    href: '/en/services/websites-stores',
    // Draft copy, pending Lex review (D-01)
    detail: {
      hero: {
        title: "A site that explains your work and helps customers reach you.",
        lead: "You approve the design before coding. The site is fast on mobile, built to be found by Google and AI agents, and gives customers a direct way to contact you.",
        cta: "Talk about my site"
      },
      labels: {
        included: "What the proposal covers",
        excluded: "What the website excludes",
        potentialLead: "The proposal helps you decide what the site should accomplish before you approve the design."
      },
      fit: [
        {
          title: "Questions on WhatsApp",
          text: "Customers have to ask for information they could find on the site."
        },
        {
          title: "Depending on social media",
          text: "People see your work only if they find your profile."
        },
        {
          title: "Sales by message",
          text: "You take orders and explain products one at a time."
        },
        {
          title: "Slow site on mobile",
          text: "Customers struggle to open and navigate your current site."
        }
      ],
      included: [
        {
          title: "Goals and pages",
          text: "We define what the site needs to explain and which pages it needs."
        },
        {
          title: "Project boundaries",
          text: "We agree on what is outside the delivery."
        },
        {
          title: "Content and access",
          text: "We list the materials and accounts the project needs."
        },
        {
          title: "Schedule and price",
          text: "The proposal sets out the schedule and price."
        }
      ],
      workflow: [
        {
          title: "First conversation",
          text: "Tell me what customers need to find on the site and what actions they should take.",
          icon: "lucide:messages-square",
          points: [
            "30 minutes, at no cost."
          ],
          summary: "You leave the conversation knowing the next step."
        },
        {
          title: "Scope proposal",
          text: "You get a scope proposal as part of the project.",
          icon: "lucide:clipboard-list",
          points: [
            "Pages and project scope",
            "Content and accounts needed"
          ],
          summary: "The proposal sets out the price and schedule for the agreed scope."
        },
        {
          title: "Design approval",
          text: "You approve the design before I write code.",
          icon: "lucide:hammer",
          points: [
            "Page review",
            "Approval before coding"
          ],
          summary: "You sign off on the design before development."
        },
        {
          title: "Build and launch",
          text: "I launch on your domain and hand over instructions.",
          icon: "lucide:check-circle",
          points: [
            "Build in a test environment",
            "Launch on your domain",
            "Content update instructions"
          ],
          summary: "You get the site on your domain and instructions for updating it."
        }
      ],
      stages: [
        {
          title: "Scope and design",
          text: "We define the pages and you approve the design.",
          icon: "lucide:clipboard-list",
          deliverables: [
            "Scope proposal",
            "Design for approval"
          ]
        },
        {
          title: "Build and launch",
          text: "I build the site and launch it on your domain.",
          icon: "lucide:hammer",
          deliverables: [
            "Mobile-friendly site",
            "Launch on your domain"
          ]
        },
        {
          title: "Follow-up",
          text: "You get instructions for maintaining the content.",
          icon: "lucide:check-circle",
          deliverables: [
            "Update instructions",
            "Guidance for account access"
          ]
        }
      ],
      deliverables: [
        "Custom design",
        "Site built to be found on Google",
        "Fast mobile navigation",
        "Direct contact button",
        "Launch on your domain",
        "Instructions for updating content"
      ],
      potential: [
        {
          title: "Free first conversation",
          text: "Tell me how customers reach you today.",
          icon: "lucide:messages-square"
        },
        {
          title: "Design before code",
          text: "You approve the design before the build.",
          icon: "lucide:list-checks"
        },
        {
          title: "Your domain",
          text: "I hand over the site running on your domain.",
          icon: "lucide:handshake"
        }
      ],
      excluded: [
        {
          title: "Text and photos",
          text: "You supply the text and photos.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Social media management",
          text: "You manage your social media accounts.",
          icon: "lucide:circle-slash"
        },
        {
          title: "Paid ads",
          text: "Campaign management is outside the project scope.",
          icon: "lucide:circle-slash"
        }
      ],
      proofs: [
        "encantos-brincantes",
        "atelie-eh-pique",
        "sudadhara"
      ],
      underTheHood: [
        "I speak with you, design the site, and build the pages. I check mobile navigation before launch."
      ],
      faq: [
        {
          question: "Can you build an online store?",
          answer: "Yes. The proposal defines what the store includes and what access it needs."
        },
        {
          question: "Who approves the design?",
          answer: "You approve it before I start coding."
        },
        {
          question: "What does it cost and how long does it take?",
          answer: "The proposal states a fixed price and schedule after our first conversation."
        },
        {
          question: "Can I use my own domain?",
          answer: "Yes. I launch the site on your domain."
        }
      ],
      testimonial: "atelie-eh-pique"
    },
  },
]);
