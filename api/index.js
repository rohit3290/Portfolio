import { createApp } from '../server/app.js';
import { getDb } from '../server/db/index.js';

const app = createApp({ serveStatic: false });

export default async function handler(req, res) {
  await getDb();
  return app(req, res);
}
