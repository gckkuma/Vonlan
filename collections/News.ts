import type { CollectionConfig } from 'payload';
import { publicRead, refreshHooks, slugField } from './shared';

export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: 'News post', plural: 'News' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'date'], group: 'Website' },
  defaultSort: '-date',
  access: publicRead,
  hooks: refreshHooks,
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 200 },
    {
      name: 'date',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
    },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'text',
      type: 'textarea',
      required: true,
      admin: { rows: 12, description: 'Leave an empty line between paragraphs.' },
    },
    slugField('news', 'title'),
  ],
};
