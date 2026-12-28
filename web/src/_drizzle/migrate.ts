/* eslint-disable no-console */
import { migrate as localMigrate } from 'drizzle-orm/node-postgres/migrator';
import { migrate as httpMigrate } from 'drizzle-orm/neon-http/migrator';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import config from './drizzle.config';
import { db, pool } from './db';

const useNeon = process.env.USE_NEON === 'true';

(async () => {
  if (process.env.DB_MIGRATING !== 'true') {
    throw new Error(
      '❌ Migration aborted: set DB_MIGRATING="true" before running this script.'
    );
  }

  console.log(`Running migrations from: ${config.out}`);

  try {
    if (useNeon) {
      const sql = neon(process.env.DATABASE_URL!);
      const httpDb = drizzle(sql);
      await httpMigrate(httpDb, { migrationsFolder: config.out! });
    } else {
      await localMigrate(db, { migrationsFolder: config.out! });
    }
    console.log('[✓] migrations applied successfully!');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  } finally {
    await pool.end().catch(() => {});
    console.log('🔒 Database connections closed');
  }
})();
