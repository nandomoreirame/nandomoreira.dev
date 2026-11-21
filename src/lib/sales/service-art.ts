import type { Locale } from '../i18n/locale';
import type { SalesService } from './catalog';

type Service = SalesService['service'];
/** The services on sale with a detail page; the others have no hero art. */
type ArtService = 'ai-app-audit' | 'web-product' | 'automation' | 'ai-governance' | 'website';

/**
 * What each detail page's hero draws, in the hub hero's pattern: line icons
 * round the frame (motifs, the last one inside the live ring at the top right)
 * and the visible labels of the service's own composition, in order.
 */
export interface ServiceArt {
  motifs: readonly string[];
  labels: readonly string[];
}

const MOTIFS: Record<ArtService, readonly string[]> = {
  'ai-app-audit': ['lucide:lock-keyhole', 'lucide:key-round', 'lucide:credit-card', 'lucide:cloud-upload', 'lucide:shield-check'],
  'web-product': ['lucide:users', 'lucide:database', 'lucide:layout-dashboard', 'lucide:mail', 'lucide:rocket'],
  automation: ['lucide:files', 'lucide:clock', 'lucide:database', 'lucide:mail', 'lucide:workflow'],
  'ai-governance': ['lucide:bot', 'lucide:git-pull-request', 'lucide:file-text', 'lucide:list-checks', 'lucide:user-round-check'],
  website: ['lucide:tag', 'lucide:calendar-days', 'lucide:credit-card', 'lucide:mail', 'lucide:globe'],
};

const LABELS: Record<Locale, Record<ArtService, readonly string[]>> = {
  'pt-BR': {
    'ai-app-audit': ['achados'],
    'web-product': ['painel', 'login'],
    automation: ['execuções'],
    'ai-governance': ['revisão', 'aprovado'],
    website: ['novo pedido'],
  },
  en: {
    'ai-app-audit': ['findings'],
    'web-product': ['dashboard', 'sign in'],
    automation: ['runs'],
    'ai-governance': ['review', 'approved'],
    website: ['new order'],
  },
};

const hasArt = (service: Service): service is ArtService => service in MOTIFS;

export const serviceArtFor = (service: Service, locale: Locale): ServiceArt => {
  if (!hasArt(service)) throw new Error(`No hero art for service "${service}"`);
  return { motifs: MOTIFS[service], labels: LABELS[locale][service] };
};
