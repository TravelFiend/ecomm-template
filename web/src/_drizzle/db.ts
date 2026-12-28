import { config } from 'dotenv';
import { Pool as PgPool } from 'pg';
import { neonConfig, Pool as NeonPool } from '@neondatabase/serverless';
import {
  drizzle as drizzlePg,
  type NodePgDatabase
} from 'drizzle-orm/node-postgres';
import {
  drizzle as drizzleNeon,
  type NeonDatabase
} from 'drizzle-orm/neon-serverless';
import * as schema from './schemas';
import ws from 'ws';

config({ path: '.env.local' });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set in environment');
}

const isMigrating = process.env.DB_MIGRATING === 'true';
const isSeeding = process.env.DB_SEEDING === 'true';

const globalForDb = globalThis as unknown as {
  pool?: NeonPool | PgPool;
};

const useNeon = process.env.USE_NEON === 'true';

const poolConfig = {
  max: isMigrating || isSeeding ? 1 : undefined,
  connectionString: databaseUrl,
  connectionTimeoutMillis: 10_000,
  idleTimeoutMillis: 30_000
};

let pool: NeonPool | PgPool;
let db: NodePgDatabase<typeof schema> | NeonDatabase<typeof schema>;

if (useNeon) {
  neonConfig.webSocketConstructor = ws;

  const neonPool =
    globalForDb.pool instanceof NeonPool
      ? globalForDb.pool
      : (globalForDb.pool = new NeonPool(poolConfig));
  pool = neonPool;
  db = drizzleNeon<typeof schema>({
    client: neonPool,
    schema,
    casing: 'snake_case'
  });
} else {
  const pgPool =
    globalForDb.pool instanceof PgPool
      ? globalForDb.pool
      : (globalForDb.pool = new PgPool(poolConfig));
  pool = pgPool;
  db = drizzlePg<typeof schema>(pgPool, { schema, casing: 'snake_case' });
}

export { db, pool };
export type DB = typeof db;
