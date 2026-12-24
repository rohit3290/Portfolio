import { createApp } from './app.js';
import { env } from './config/env.js';
import { getDb } from './db/index.js';

const app = createApp({ serveStatic: true });

await getDb();

app.listen(env.port, () => {
  console.log(`[SERVER] Portfolio API running at http://localhost:${env.port}`);
  console.log(`[SERVER] Health endpoint: http://localhost:${env.port}/api/health`);
});
