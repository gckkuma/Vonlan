/** Updates the database structure when a database is connected, then builds the site. */
import { spawnSync } from 'node:child_process';

const run = (command) => {
  const { status } = spawnSync(command, { stdio: 'inherit', shell: true });
  if (status !== 0) process.exit(status ?? 1);
};

if (process.env.DATABASE_URL || process.env.POSTGRES_URL) run('npx payload migrate');
else console.log('No database connected: building without admin content.');
run('npx next build');
