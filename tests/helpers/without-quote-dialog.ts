/**
 * The quote dialog is mounted on every human page (services-hub, REQ-008). A test about
 * a page's own forms, headings or buttons strips it first, so it keeps asserting the page.
 */
export const withoutQuoteDialog = (html: string): string =>
  html.replace(/<dialog\b[^>]*\bid="quote-dialog"[\s\S]*?<\/dialog>/, '');
