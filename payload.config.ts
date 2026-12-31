import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import sharp from 'sharp';
import { Media } from './collections/Media';
import { News } from './collections/News';
import { Projects } from './collections/Projects';
import { Users } from './collections/Users';
import { Vacancies } from './collections/Vacancies';
import { DATABASE_URL } from './lib/database-url';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    theme: 'light',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' - Vonlan Admin' },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Icon#Icon',
      },
    },
  },
  collections: [News, Vacancies, Projects, Media, Users],
  // The database structure only ever changes through the files in /migrations.
  db: postgresAdapter({
    pool: { connectionString: DATABASE_URL },
    migrationDir: path.resolve(dirname, 'migrations'),
    push: false,
  }),
  graphQL: { disable: true },
  i18n: { translations: { en: { general: { createNew: 'Add new' } } } },
  telemetry: false,
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    // Photos go to Vercel Blob when it is connected, otherwise to the local disk.
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      token: blobToken || '',
      addRandomSuffix: true,
      // Upload from the browser, as Vercel limits requests to the site to 4.5MB.
      clientUploads: true,
      collections: { media: { disablePayloadAccessControl: true } },
    }),
  ],
});
