import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8'));
const version = pkg.version || '1.0.0';
const isWin = process.platform === 'win32';

function run(command, args, env = process.env) {
  return new Promise((res, rej) => {
    const child = spawn(command, args, { stdio: 'inherit', env });
    child.on('exit', (code) => {
      if (code === 0) res();
      else rej(new Error(`Command failed (${command} ${args.join(' ')}) with code ${code}`));
    });
  });
}

async function buildAndZip(edition) {
  const upper = edition.toUpperCase();
  const outDir = resolve(process.cwd(), 'releases', upper);
  mkdirSync(outDir, { recursive: true });
  mkdirSync(resolve(process.cwd(), 'releases', 'CLIENTES'), { recursive: true });

  const zipName = `redlion-menusync-${upper}-v${version}.zip`;
  const zipPath = resolve(outDir, zipName);

  console.log(`\n=======================================================`);
  console.log(`🦁 Empaquetando ${upper} v${version} -> releases/${upper}/${zipName}`);
  console.log(`=======================================================`);

  const env = {
    ...process.env,
    VITE_EDITION: edition,
    VITE_APP_VERSION: version,
  };

  if (isWin) {
    await run('cmd.exe', ['/c', 'npx', 'tsc', '-b'], env);
    await run('cmd.exe', ['/c', 'npx', 'vite', 'build'], env);
    await run(
      'python',
      [
        '-c',
        `import os, zipfile; zf = zipfile.ZipFile(r'${zipPath}', 'w', zipfile.ZIP_DEFLATED); [zf.write(os.path.join(r, f), os.path.relpath(os.path.join(r, f), 'dist').replace(os.sep, '/')) for r, _, fs in os.walk('dist') for f in fs]; zf.close()`,
      ],
      env
    );
  } else {
    await run('npx', ['tsc', '-b'], env);
    await run('npx', ['vite', 'build'], env);
    await run('zip', ['-r', zipPath, '.'], { ...env });
  }

  const sizeMb = (statSync(zipPath).size / (1024 * 1024)).toFixed(2);
  console.log(`✅ Generado: ${zipPath} (${sizeMb} MB)`);
}

(async () => {
  await buildAndZip('flex');
  await buildAndZip('one');
  console.log('\n🎉 Todas las ediciones (FLEX y ONE) quedaron compiladas y empaquetadas en releases/.\n');
})().catch((err) => {
  console.error('❌ Error al empaquetar ediciones:', err.message);
  process.exit(1);
});
