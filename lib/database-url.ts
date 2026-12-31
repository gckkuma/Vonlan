/** Set by the Neon integration on Vercel. Without it the site runs with no admin content. */
export const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
