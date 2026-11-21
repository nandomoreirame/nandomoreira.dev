import type { Project } from '../../content/schemas/project';
import { generateArt } from '../art';

type CaseImage = NonNullable<Project['images']>[number];

export type CaseVisual =
  | { image: CaseImage; art?: never }
  | { image?: never; art: string };

export function caseVisual(
  project: Pick<Project, 'slug' | 'block' | 'art' | 'images'>,
): CaseVisual {
  const image = project.images?.[0];
  if (image) return { image };

  return { art: generateArt({ slug: project.slug, block: project.block, art: project.art, aspect: 'card' }) };
}
