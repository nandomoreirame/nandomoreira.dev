import { absoluteUrl } from '../aeo/urls';
import type { Locale } from '../i18n/locale';
import type { SalesService, ServiceDetail } from '../sales/catalog';
import { salesCopy } from '../sales/copy';
import { AGENT_TOOLS, toolFor } from '../sales/tools';

/**
 * Markdown twins of the services hub and of each service detail page, for the
 * AI view (<page>/ia and <page>.md). They follow the human page section by
 * section and read the same catalog and copy, so the two never drift.
 */

const frontmatter = (title: string, url: string): string[] => ['---', `title: ${title}`, `url: ${url}`, '---', ''];

const bullets = (items: readonly string[]): string[] => items.map((item) => `- ${item}`);

const titled = (items: ReadonlyArray<{ title: string; text: string }>): string[] =>
  items.map(({ title, text }) => `- **${title}:** ${text}`);

export const servicesHubMarkdown = ({
  site,
  services,
  cases,
  locale = 'pt-BR',
}: {
  site: URL;
  services: readonly SalesService[];
  /** The proof cases shown on the hub, already localised. */
  cases: ReadonlyArray<{ title: string; text: string; href: string }>;
  locale?: Locale;
}): string => {
  const { hub } = salesCopy(locale);
  const hubPath = locale === 'en' ? '/en/services' : '/servicos';
  return [
    ...frontmatter(hub.title, absoluteUrl(site, hubPath)),
    `# ${hub.hero.title}`,
    '',
    hub.hero.lead,
    '',
    `## ${hub.services.title}`,
    '',
    hub.services.lead,
    '',
    ...services
      .filter((service) => service.href)
      .map((service) => `- [${service.title}](${absoluteUrl(site, service.href!)}): ${service.summary}`),
    '',
    `## ${hub.method.title}`,
    '',
    hub.method.lead,
    '',
    ...hub.method.steps.flatMap((step, index) => [
      `${index + 1}. **${step.title}**`,
      ...step.points.map((point) => `   - ${point}`),
    ]),
    '',
    `## ${hub.proofs.title}`,
    '',
    ...cases.map(({ title, text, href }) => `- [${title}](${absoluteUrl(site, href)}): ${text}`),
    '',
    `## ${salesCopy(locale).faqHeader.title}`,
    '',
    ...hub.faq.flatMap(({ question, answer }) => [`### ${question}`, '', answer, '']),
  ].join('\n');
};

export const serviceMarkdown = ({
  site,
  service,
  locale = 'pt-BR',
}: {
  site: URL;
  service: SalesService & { detail: ServiceDetail };
  locale?: Locale;
}): string => {
  const { detail } = service;
  const { detail: labels } = salesCopy(locale);
  const severity = labels.structured.severity;
  const section = (title: string, body: string[]): string[] => [`## ${title}`, '', ...body, ''];

  return [
    ...frontmatter(service.title, absoluteUrl(site, service.href!)),
    `# ${detail.hero.title}`,
    '',
    detail.hero.lead,
    '',
    ...(detail.builtWith ? [`${detail.builtWith.label}: ${detail.builtWith.tools.map((id) => toolFor(id).name).join(', ')}.`, ''] : []),
    ...(detail.readiness
      ? section(detail.readiness.title, [
          detail.readiness.lead,
          '',
          `### ${detail.readiness.prototype.title}`,
          '',
          ...bullets(detail.readiness.prototype.items),
          '',
          `### ${detail.readiness.production.title}`,
          '',
          ...bullets(detail.readiness.production.items),
        ])
      : []),
    ...(detail.risks
      ? section(detail.risks.title, [
          detail.risks.lead,
          '',
          ...detail.risks.items.map(({ title, text, severity: level }) => `- **${title}** (${severity[level]}): ${text}`),
        ])
      : [...section(labels.fit, titled(detail.fit)), ...section(detail.labels?.included ?? labels.included, titled(detail.included))]),
    ...(detail.architecture
      ? section(detail.architecture.title, [
          detail.architecture.lead,
          '',
          ...detail.architecture.layers.map(
            ({ title, text, tools }) => `- **${title}:** ${text} (${tools.map((id) => toolFor(id).name).join(', ')})`,
          ),
        ])
      : []),
    ...(detail.pipeline
      ? section(detail.pipeline.title, [
          detail.pipeline.lead,
          '',
          `### ${detail.pipeline.before.title}`,
          '',
          ...detail.pipeline.before.steps.map((step, index) => `${index + 1}. ${step}`),
          '',
          `### ${detail.pipeline.after.title}`,
          '',
          ...detail.pipeline.after.steps.map((step, index) => `${index + 1}. ${step}`),
        ])
      : []),
    ...(detail.autonomy
      ? section(detail.autonomy.title, [
          detail.autonomy.lead,
          '',
          ...detail.autonomy.columns.flatMap(({ title, items }) => [`### ${title}`, '', ...bullets(items), '']),
        ])
      : []),
    ...(detail.pageAnatomy
      ? section(detail.pageAnatomy.title, [
          detail.pageAnatomy.lead,
          '',
          ...detail.pageAnatomy.callouts.map(({ title, text }, index) => `${index + 1}. **${title}:** ${text}`),
        ])
      : []),
    ...(detail.stages
      ? section(detail.journey?.title ?? labels.stages, [
          ...(detail.journey ? [detail.journey.lead, ''] : []),
          ...detail.stages.flatMap(({ title, text, deliverables }, index) => [
            `${index + 1}. **${title}:** ${text}`,
            ...(deliverables ?? []).map((item) => `   - ${item}`),
          ]),
        ])
      : []),
    ...(detail.workflow
      ? section(detail.process?.title ?? labels.workflow, [
          ...(detail.process ? [detail.process.lead, ''] : []),
          ...detail.workflow.flatMap(({ title, text, points }, index) => [
            `${index + 1}. **${title}:** ${text}`,
            ...(points ?? []).map((point) => `   - ${point}`),
          ]),
        ])
      : []),
    ...(detail.deliverables ? section(labels.receives, bullets(detail.deliverables)) : []),
    ...(detail.potential
      ? section(labels.potential.title, [detail.labels?.potentialLead ?? labels.potential.lead, '', ...titled(detail.potential)])
      : []),
    ...(detail.excluded ? section(detail.labels?.excluded ?? labels.excluded, titled(detail.excluded)) : []),
    ...section(labels.about, [
      ...detail.underTheHood.flatMap((text) => [text, '']),
      `${labels.structured.tools}: ${AGENT_TOOLS.map((id) => toolFor(id).name).join(', ')}.`,
    ]),
    ...(detail.triggers ? section(detail.triggers.title, detail.triggers.items.map((phrase) => `- “${phrase}”`)) : []),
    ...section(
      labels.faq,
      detail.faq.flatMap(({ question, answer }) => [`### ${question}`, '', answer, '']),
    ),
  ].join('\n');
};
