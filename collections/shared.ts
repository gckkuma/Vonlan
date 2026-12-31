import type { Access, CollectionConfig, Field } from 'payload';
import { revalidatePath } from 'next/cache';
import { PROJECTS } from '../lib/data/projects';

const loggedIn: Access = ({ req }) => Boolean(req.user);

/** Everyone can read; only logged-in staff can change anything. */
export const publicRead: CollectionConfig['access'] = {
  read: () => true,
  create: loggedIn,
  update: loggedIn,
  delete: loggedIn,
};

export const staffOnly: CollectionConfig['access'] = {
  admin: ({ req }) => Boolean(req.user),
  read: loggedIn,
  create: loggedIn,
  update: loggedIn,
  delete: loggedIn,
  unlock: loggedIn,
};

/** Rebuild public pages after a change. Skipped when run outside the web server. */
function refreshSite() {
  try {
    revalidatePath('/', 'layout');
  } catch {
    /* no page cache to refresh, e.g. in a command-line script */
  }
}

export const refreshHooks: CollectionConfig['hooks'] = {
  afterChange: [refreshSite],
  afterDelete: [refreshSite],
};

const slugify = (text: string) =>
  text
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 70)
    .replace(/^-+|-+$/g, '');

/**
 * The page link, made from the title once and then kept, so that editing a
 * title never breaks a link that has already been shared.
 */
export const slugField = (collection: 'news' | 'projects', source: string): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: { hidden: true },
  hooks: {
    beforeValidate: [
      async ({ data, originalDoc, req }) => {
        if (originalDoc?.slug) return originalDoc.slug;
        const base = slugify(String(data?.[source] ?? '')) || `${collection}-${Date.now()}`;
        for (let n = 1; ; n++) {
          const slug = n === 1 ? base : `${base}-${n}`;
          const isOldProject = collection === 'projects' && PROJECTS.some((p) => p.slug === slug);
          if (isOldProject) continue;
          const { totalDocs } = await req.payload.count({ collection, where: { slug: { equals: slug } }, req });
          if (totalDocs === 0) return slug;
        }
      },
    ],
  },
});
