const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const hashedCss = /^public-site-[a-f0-9]{10}\.css$/i;
const ignoredDirectories = new Set(['.git', 'node_modules', 'vendor', '.preview-check']);

async function collectHtml(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        files.push(...(await collectHtml(path.join(directory, entry.name))));
      }
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(path.join(directory, entry.name));
    }
  }
  return files;
}

async function cleanOldBuilds() {
  const htmlFiles = await collectHtml(root);
  const html = (await Promise.all(htmlFiles.map((file) => fs.readFile(file, 'utf8')))).join('\n');
  const referenced = new Set(html.match(/public-site-[a-f0-9]{10}\.css/gi) || []);
  const entries = await fs.readdir(root, { withFileTypes: true });
  const removed = [];
  for (const entry of entries) {
    if (!entry.isFile() || !hashedCss.test(entry.name) || referenced.has(entry.name)) continue;
    const target = path.resolve(root, entry.name);
    if (path.dirname(target) !== root) continue;
    await fs.unlink(target);
    removed.push(entry.name);
  }
  return removed;
}

if (require.main === module) {
  cleanOldBuilds()
    .then((removed) => {
      console.log(
        removed.length
          ? `Removed ${removed.length} unreferenced CSS file(s): ${removed.join(', ')}`
          : 'No unreferenced hashed CSS files found.'
      );
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}

module.exports = { cleanOldBuilds };
