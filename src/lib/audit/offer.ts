import type { Locale } from '../i18n/locale';
import { detailFor } from '../sales/catalog';

export const AI_APP_AUDIT_SERVICE = 'ai-app-audit';

export const auditOfferFor = (locale: Locale) => {
  const offer = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale);
  if (!offer) throw new Error(`Missing audit catalog entry for ${locale}`);
  return offer;
};

export const AI_APP_AUDIT_PT = auditOfferFor('pt-BR');
export const AI_APP_AUDIT_EN = auditOfferFor('en');
