import { z } from 'zod';
import { SERVICES } from '../hire/schema';

const item = z.object({ title: z.string().min(1), text: z.string().min(1) });

const workflowStep = item.extend({
  icon: z.string().min(1).optional(),
  points: z.array(z.string().min(1)).min(1).optional(),
  summary: z.string().min(1).optional(),
});

const stageStep = item.extend({
  icon: z.string().min(1).optional(),
  deliverables: z.array(z.string().min(1)).min(2).optional(),
});

const detailSchema = z.object({
  hero: z.object({ title: z.string().min(1), lead: z.string().min(1), cta: z.string().min(1) }),
  anatomy: z.array(item.extend({ note: z.string().min(1) })).length(4).optional(),
  fit: z.array(item).length(4),
  included: z.array(item).min(1),
  addons: z.array(item).min(1).optional(),
  labels: z
    .object({
      included: z.string().min(1),
      excluded: z.string().min(1),
      potentialLead: z.string().min(1),
    })
    .optional(),
  proofs: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(1).max(3).optional(),
  testimonial: z.string().regex(/^[a-z0-9-]+$/).optional(),
  underTheHood: z.array(z.string().min(1)).min(1),
  comparison: z
    .object({
      caption: z.string().min(1),
      columns: z.array(z.string()).length(3),
      rows: z.array(z.object({ criterion: z.string(), values: z.array(z.string()).length(3) })).min(1),
    })
    .optional(),
  workflow: z.array(workflowStep).optional(),
  offerFacts: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).optional(),
  excluded: z
    .array(z.object({ icon: z.string().min(1), title: z.string().min(1), text: z.string().min(1) }))
    .min(1)
    .optional(),
  stages: z.array(stageStep).optional(),
  deliverables: z.array(z.string().min(1)).min(4).optional(),
  potential: z
    .array(z.object({ icon: z.string().min(1), title: z.string().min(1), text: z.string().min(1) }))
    .length(3)
    .optional(),
  sampleReportHref: z.string().min(1).optional(),
  faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
});

export const serviceSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  service: z.enum(SERVICES),
  icon: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  audience: z.string().min(1),
  receives: z.array(z.string().min(1)).min(3).max(4),
  detail: detailSchema.optional(),
  /** Slug of the portfolio or lab case that proves the service. */
  caseSlug: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  /** Root-relative sub-page; set only on services whose detail page is published. */
  href: z.string().startsWith('/').optional(),
});

export type SalesService = z.infer<typeof serviceSchema>;
export type ServiceDetail = z.infer<typeof detailSchema>;
