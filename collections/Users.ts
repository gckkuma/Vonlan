import type { CollectionConfig } from 'payload';
import { staffOnly } from './shared';

/** Staff who can log in. Everyone has the same access. */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Staff login', plural: 'Staff logins' },
  auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email'], group: 'Settings' },
  access: staffOnly,
  fields: [{ name: 'name', type: 'text', required: true }],
};
