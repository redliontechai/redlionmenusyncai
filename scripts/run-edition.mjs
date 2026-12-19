import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [, , mode = 'build', editionArg = 'flex'] = process.argv;
const edition = editionArg.toLowerCase() === 'one' ? 'one' : 'flex';
const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8'));

const env = {
  ...process.env,
  VITE_EDITION: edition,
  VITE_APP_VERSION: pkg.version || '1.0.0',
};

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'cmd.exe' : 'npx';

function run(args) {
  return new Promise((res, rej) => {
    const cmdArgs = isWin ? ['/c', ...args] : args;
    const child = spawn(npmCmd, cmdArgs, { stdio: 'inherit', env });
    child.on('exit', (code) => {
      if (code === 0) res();
      else rej(new Error(`Command failed with exit code ${code}`));
    });
  });
}

(async () => {
  console.log(`\n🦁 Red Lion MenuSync — Modo: ${mode.toUpperCase()} | Edición: ${edition.toUpperCase()} (v${env.VITE_APP_VERSION})\n`);
  if (mode === 'dev') {
    await run(['npx', 'vite', '--host']);
  } else {
    await run(['npx', 'tsc', '-b']);
    await run(['npx', 'vite', 'build']);
  }
})().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
