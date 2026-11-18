import { z } from 'zod';
import type { Locale } from '../i18n/locale';
import { serviceSchema, type SalesService, type ServiceDetail } from './catalog-schema';
import { SALES_SERVICES_EN } from './catalog-en';
export { serviceSchema } from './catalog-schema';
export type { SalesService, ServiceDetail } from './catalog-schema';

/** Hub order. Parsed at load, so a malformed entry fails the build, not a visit. */
export const SALES_SERVICES: readonly SalesService[] = z.array(serviceSchema).parse([
  {
    slug: 'auditoria-apps-ia',
    service: 'ai-app-audit',
    icon: 'lucide:shield-check',
    title: 'Auditoria e correção de apps feitas com IA',
    summary:
      'Seu app nasceu numa ferramenta de IA e ficou frágil? Eu leio o código, aponto o que pode quebrar ou vazar dados e corrijo o que importa.',
    audience: 'Quem lançou um app com ajuda de IA e precisa confiar nele antes de mostrar a clientes.',
    receives: [
      'Relatório claro dos riscos encontrados',
      'Correção das falhas mais graves',
      'Testes que protegem o que foi corrigido',
      'Plano para o que fica para depois',
    ],
    href: '/servicos/auditoria-apps-ia',
  },
  {
    slug: 'produtos-web',
    service: 'web-product',
    icon: 'lucide:layout-dashboard',
    title: 'Produtos web',
    summary:
      'Um sistema com login, cadastro e dados guardados com segurança, construído como produto de verdade e não como protótipo.',
    audience: 'Empreendedores e equipes com uma plataforma ou serviço digital para tirar do papel.',
    receives: [
      'Área logada com login',
      'Painel administrativo',
      'Testes automatizados desde o início',
      'Código documentado e seu',
    ],
    caseSlug: 'bragstack',
  },
  {
    slug: 'ia-dados-automacao',
    service: 'automation',
    icon: 'lucide:bot',
    title: 'IA, dados e automação',
    summary:
      'Pipelines de dados e automações que tiram do caminho o trabalho repetitivo: planilhas que se preenchem, dados que se normalizam e rotinas que rodam sozinhas.',
    audience: 'Negócios e times que perdem horas com planilhas, arquivos soltos e tarefas manuais.',
    receives: [
      'Integração entre as ferramentas que você usa',
      'Tratamento e normalização dos dados',
      'Relatórios automáticos',
      'Menos erros manuais',
    ],
    caseSlug: 'financial-normalization',
  },
  {
    slug: 'governanca-ia',
    service: 'ai-governance',
    icon: 'lucide:scale',
    title: 'Governança de IA',
    summary:
      'Regras, método e verificação para usar agentes de código com segurança: o que a IA pode fazer sozinha, o que exige revisão e como provar que funciona.',
    audience: 'Times que já usam IA para programar e querem controle sobre qualidade e risco.',
    receives: [
      'Fluxo de trabalho com especificação e testes',
      'Regras e limites para os agentes',
      'Memória e contexto compartilhados',
      'Revisão independente antes de entregar',
    ],
    caseSlug: 'amnesia-claude-code',
  },
  {
    slug: 'sites-lojas-virtuais',
    service: 'website',
    icon: 'lucide:app-window',
    title: 'Sites e lojas virtuais',
    summary:
      'Seu site institucional, landing page, blog ou loja virtual, rápido no celular, feito para ser encontrado no Google e com contato direto.',
    audience: 'Empresas, clínicas e profissionais que precisam de uma presença online confiável.',
    receives: [
      'Design sob medida',
      'Feito para ser encontrado no Google',
      'Rápido no celular',
      'Botão de contato direto',
    ],
    caseSlug: 'encantos-brincantes',
  },
]);

export const serviceAnchor = (slug: string): string => `servico-${slug}`;

export const servicesFor = (locale: Locale = 'pt-BR'): readonly SalesService[] =>
  locale === 'en' ? SALES_SERVICES_EN : SALES_SERVICES;

/** Services whose detail sub-page is published, as `<slug>` under the services base. */
export const detailSlugs = (locale: Locale = 'pt-BR'): string[] =>
  servicesFor(locale)
    .filter(service => service.href)
    .map(service => service.slug);

/** Detail cards are not linked from the legacy landing; the hub links `href` instead. */
export const SHOW_DETAIL_LINKS = false;

export const detailFor = (
  slug: string,
  locale: Locale = 'pt-BR',
): (SalesService & { detail: ServiceDetail }) | undefined => {
  const found = servicesFor(locale).find(service => service.slug === slug);
  return found?.detail ? (found as SalesService & { detail: ServiceDetail }) : undefined;
};
