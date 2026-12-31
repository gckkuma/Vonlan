import type { CollectionConfig } from 'payload';
import { publicRead, refreshHooks } from './shared';

/** Photos uploaded from the news and project forms. Not listed in the menu. */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: { group: false },
  access: publicRead,
  hooks: refreshHooks,
  upload: {
    // No SVG: it can carry scripts.
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    crop: false,
    focalPoint: false,
  },
  fields: [],
};
