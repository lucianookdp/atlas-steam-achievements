// Builds dist/Atlas-<version>-windows-x64.zip with the Node.js that runs this script, so users install nothing.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { version } = require('./package.json');

const FILES = ['Abrir Atlas.cmd', 'Somente leitura.cmd', 'LICENSE.txt', 'README.md', 'docs', 'index.html', 'app.js', 'styles.css', 'icon.svg', 'package.json',
  'server.js', 'queue.js', 'unlocker.js', 'verify-unlock.js', 'steam-client.js', 'steam-schema.js', 'steam-native.js', 'steam-native.ps1', 'store-info.js', 'activity-log.js'];

(async () => {
  if (process.platform !== 'win32' || process.arch !== 'x64') throw new Error('Run this on 64-bit Windows.');
  const dist = path.join(__dirname, 'dist');
  const folder = path.join(dist, 'Atlas');
  const zip = path.join(dist, `Atlas-${version}-windows-x64.zip`);
  fs.rmSync(folder, { recursive: true, force: true });
  fs.rmSync(zip, { force: true });
  fs.mkdirSync(path.join(folder, 'runtime'), { recursive: true });
  for (const file of FILES) fs.cpSync(path.join(__dirname, file), path.join(folder, file), { recursive: true });
  fs.copyFileSync(process.execPath, path.join(folder, 'runtime', 'node.exe'));
  // Node.js may only be redistributed together with its license.
  const license = await fetch(`https://raw.githubusercontent.com/nodejs/node/${process.version}/LICENSE`);
  if (!license.ok) throw new Error(`Could not get the Node.js license (${license.status}).`);
  fs.writeFileSync(path.join(folder, 'runtime', 'LICENSE'), await license.text());
  execFileSync(path.join(process.env.SystemRoot, 'System32', 'tar.exe'), ['-a', '-c', '-f', zip, '-C', dist, 'Atlas']);
  fs.rmSync(folder, { recursive: true });
  console.log(`${path.relative(__dirname, zip)} (${(fs.statSync(zip).size / 1024 / 1024).toFixed(0)} MB, Node.js ${process.version})`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
