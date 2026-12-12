import { Lexer } from 'marked';

interface OutcomePart {
  text: string;
  href?: string;
}

export const caseOutcomeParts = (outcome: string): OutcomePart[] =>
  Lexer.lexInline(outcome).map(token => {
    if (token.type === 'link' && token.raw.startsWith('[')) {
      const url = URL.parse(token.href);
      if (url?.protocol === 'https:') return { text: token.text, href: url.href };
    }

    return { text: token.raw };
  });
