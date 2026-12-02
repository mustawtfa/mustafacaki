import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, extname, join } from 'node:path';
import { content } from './src/content.mjs';
import { localized } from './src/locales.mjs';
import { origin, render, renderNotFound } from './src/page.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');

await rm(output, { recursive: true, force: true });
await cp(join(root, 'site'), output, { recursive: true });

const assetSource = join(root, 'asset-source');
for (const name of (await readdir(assetSource)).sort()) {
  const packed = JSON.parse(await readFile(join(assetSource, name), 'utf8'));
  for (const [path, data] of Object.entries(packed)) {
    if (!/^assets\/(?:[a-z0-9-]+\/)*[a-z0-9.-]+$/i.test(path)) {
      throw new Error(`Invalid asset path: ${path}`);
    }

    const target = join(output, path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(data, 'base64'));
  }
}

async function fingerprintAsset(filename) {
  const bytes = await readFile(join(output, 'assets', filename));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const extension = extname(filename);
  const versioned = `${filename.slice(0, -extension.length)}.${hash}${extension}`;
  await writeFile(join(output, 'assets', versioned), bytes);
  return `/assets/${versioned}`;
}

const [style, script, fonts] = await Promise.all([
  fingerprintAsset('site.css'),
  fingerprintAsset('site.js'),
  fingerprintAsset('fonts.css'),
]);
const assets = { style, script, fonts };

for (const [language, copy] of Object.entries({ ...content, ...localized })) {
  const directory = join(output, copy.path);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), render(language, copy, assets));
}

await writeFile(join(output, '404.html'), renderNotFound(content.tr, content.en, assets));
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values({ ...content, ...localized }).map(({ path }) => `  <url><loc>${origin + path}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
