export type Severity = 'critical' | 'high' | 'medium';

/** Badge colours per severity: text and outline only, from the theme tokens. */
export const SEVERITY_BADGE: Record<Severity, string> = {
  critical: 'border-destructive text-destructive',
  high: 'border-warning text-warning',
  medium: 'border-border-strong text-muted-foreground',
};
