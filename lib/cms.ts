import 'server-only';
import type { Media } from '@/payload-types';
import { DATABASE_URL } from './database-url';
import { PROJECTS, type Project } from './data/projects';

/**
 * Content added in the admin panel. Database errors are deliberately not
 * caught: Next.js then keeps serving the last good version of the page.
 */
async function cms() {
  if (!DATABASE_URL) return null;
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')]);
  return getPayload({ config });
}

const photoUrl = (photo: number | Media | null | undefined) =>
  (photo && typeof photo === 'object' && photo.url) || null;

export interface NewsPost {
  slug: string;
  title: string;
  date: string;
  photo: string | null;
  text: string;
}

export async function getNews(limit = 0): Promise<NewsPost[]> {
  const payload = await cms();
  if (!payload) return [];
  const { docs } = await payload.find({ collection: 'news', sort: ['-date', '-createdAt'], limit, pagination: false, depth: 1 });
  return docs.map((d) => ({ slug: d.slug ?? '', title: d.title, date: d.date, photo: photoUrl(d.photo), text: d.text }));
}

export interface Vacancy {
  id: number;
  title: string;
  description: string;
  closingDate: string;
}

const sriLankaDay = (date: Date) => date.toLocaleDateString('en-CA', { timeZone: 'Asia/Colombo' });

/** Vacancies that can still be applied for, including on the closing date itself. */
export async function getOpenVacancies(): Promise<Vacancy[]> {
  const payload = await cms();
  if (!payload) return [];
  const { docs } = await payload.find({ collection: 'vacancies', sort: 'closingDate', pagination: false });
  const today = sriLankaDay(new Date());
  return docs
    .filter((d) => sriLankaDay(new Date(d.closingDate)) >= today)
    .map(({ id, title, description, closingDate }) => ({ id, title, description, closingDate }));
}

/** Projects from the admin panel (newest first) followed by the original register. */
export async function getAllProjects(): Promise<Project[]> {
  const payload = await cms();
  if (!payload) return PROJECTS;
  const { docs } = await payload.find({ collection: 'projects', sort: '-createdAt', pagination: false, depth: 1 });
  const added = docs.map(
    (d): Project => ({
      slug: d.slug ?? '',
      name: d.name,
      client: d.client,
      valueLKR: null,
      value: null,
      year: d.year,
      status: d.status,
      sector: d.sector,
      overseas: false,
      capacity: '',
      description: d.description,
      photos: d.photos.map(photoUrl).filter((url) => url !== null),
    }),
  );
  return [...added, ...PROJECTS];
}
