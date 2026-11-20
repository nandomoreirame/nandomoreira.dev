import { generateArt } from '../art';
import { collectionOfBlock } from '../catalog/groups';
import { getAllProjects } from '../content';
import { withLocale, type Locale } from '../i18n/locale';
import { messagesFor } from '../i18n/messages';

interface ProofOverride {
  slug: string;
  tag: string;
  text: string;
}

export async function proofCardsFor(
  slugs: readonly string[],
  locale: Locale,
  overrides: readonly ProofOverride[] = [],
) {
  const projects = new Map((await getAllProjects(locale)).map(project => [project.slug, project]));
  const copy = new Map(overrides.map(entry => [entry.slug, entry]));
  const { blocks } = messagesFor(locale).catalog;

  return slugs.flatMap(slug => {
    const project = projects.get(slug);
    if (!project) return [];
    const override = copy.get(slug);
    return [{
      slug,
      title: project.title,
      tag: override?.tag ?? blocks[project.block],
      text: override?.text ?? project.summary,
      href: withLocale(`/${collectionOfBlock(project.block)}/${slug}`, locale),
      confidential: project.confidential,
      art: generateArt({ slug, block: project.block, art: project.art, aspect: 'card' }),
    }];
  });
}
