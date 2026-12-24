import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function run(label, cmd, args, color) {
  const child = spawn(cmd, args, {
    cwd: rootDir,
    stdio: 'pipe',
    shell: process.platform === 'win32',
    env: { ...process.env, FORCE_COLOR: '1' }
  });

  const prefix = `\x1b[${color}m[${label}]\x1b[0m `;
  child.stdout.on('data', (chunk) => {
    chunk.toString().split(/\r?\n/).forEach((line) => {
      if (line.trim()) process.stdout.write(prefix + line + '\n');
    });
  });
  child.stderr.on('data', (chunk) => {
    chunk.toString().split(/\r?\n/).forEach((line) => {
      if (line.trim()) process.stderr.write(prefix + line + '\n');
    });
  });
  return child;
}

const server = run('API', 'node', ['server/index.js'], '36');
const client = run('WEB', 'npx', ['vite'], '35');

function shutdown() {
  server.kill('SIGINT');
  client.kill('SIGINT');
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
