import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'dist');

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const apps = [
  { name: 'public-website', base: '/', dest: '' },
  { name: 'workforce-app', base: '/worker/', dest: 'worker' },
  { name: 'admin-panel', base: '/admin/', dest: 'admin' },
  { name: 'client-portal', base: '/client/', dest: 'client' },
];

for (const app of apps) {
  console.log(`\nBuilding ${app.name} with base="${app.base}"...`);
  execSync(`npm --workspace=apps/${app.name} run build`, {
    stdio: 'inherit',
    env: {
      ...process.env,
      VITE_BASE_PATH: app.base,
    },
  });

  const appDist = path.join(root, 'apps', app.name, 'dist');
  const targetDir = app.dest ? path.join(outDir, app.dest) : outDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.cpSync(appDist, targetDir, { recursive: true });
}

console.log('\nCombined Vercel output assembled in ./dist');
