import { getDb } from './index.js';

const db = await getDb();
await db.resetSeed();
console.log(`[SEED] Database (${db.driver}) reset and seeded with initial portfolio data.`);
process.exit(0);
