import type { CollectionConfig } from 'payload';
import { SECTORS } from '../lib/data/sectors';
import { publicRead, refreshHooks, slugField } from './shared';

/** New projects only. The original register stays in lib/data/projects.json. */
export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'client', 'year', 'status'],
    group: 'Website',
    description: 'Projects added here appear on the website together with the original project list.',
  },
  access: publicRead,
  hooks: refreshHooks,
  fields: [
    { name: 'name', type: 'text', label: 'Project name', required: true, maxLength: 250 },
    { name: 'client', type: 'text', required: true, maxLength: 250 },
    {
      name: 'sector',
      type: 'select',
      required: true,
      options: SECTORS.map((s) => ({ label: s.name, value: s.slug })),
    },
    {
      name: 'year',
      type: 'text',
      required: true,
      defaultValue: () => String(new Date().getFullYear()),
      validate: (value: unknown) => /^\d{4}$/.test(String(value ?? '')) || 'Enter a year, such as 2026',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'Ongoing',
      options: ['Ongoing', 'Completed'],
    },
    {
      name: 'photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
      maxRows: 20,
      admin: { description: 'The first photo is the main one.' },
    },
    { name: 'description', type: 'textarea', required: true, admin: { rows: 8 } },
    slugField('projects', 'name'),
  ],
};
