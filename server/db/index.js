import { env } from '../config/env.js';
import { sqliteRepo } from './sqlite.js';
import { mongoRepo } from './mongo.js';

let activeRepo = null;
let initPromise = null;

export async function getDb() {
  if (activeRepo) return activeRepo;
  if (!initPromise) {
    initPromise = (async () => {
      if (env.mongoUri) {
        try {
          await mongoRepo.connect();
          console.log('[DB] Connected to MongoDB via Mongoose.');
          activeRepo = mongoRepo;
          return activeRepo;
        } catch (err) {
          console.warn(
            `[DB] MongoDB connection failed (${err.message}). Falling back to local SQLite.`
          );
        }
      }
      await sqliteRepo.connect();
      console.log('[DB] Using persistent local SQLite database (server/data/portfolio.db).');
      activeRepo = sqliteRepo;
      return activeRepo;
    })();
  }
  return initPromise;
}
