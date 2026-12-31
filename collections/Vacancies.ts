import type { CollectionConfig } from 'payload';
import { publicRead, refreshHooks } from './shared';

export const Vacancies: CollectionConfig = {
  slug: 'vacancies',
  labels: { singular: 'Vacancy', plural: 'Vacancies' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'closingDate'], group: 'Website' },
  access: publicRead,
  hooks: refreshHooks,
  fields: [
    { name: 'title', type: 'text', label: 'Job title', required: true, maxLength: 120 },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      admin: { rows: 10, description: 'Duties, requirements and location. Leave an empty line between paragraphs.' },
    },
    {
      name: 'closingDate',
      type: 'date',
      label: 'Closing date',
      required: true,
      admin: {
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
        description: 'The last day people can apply. The vacancy leaves the website after this day.',
      },
    },
  ],
};
