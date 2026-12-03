import assert from 'node:assert/strict';
import sharp from 'sharp';
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { gzipSync, brotliCompressSync } from 'node:zlib';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(item => item.isDirectory() ? walk(resolve(dir, item.name)) : [resolve(dir, item.name)]);
const files = walk(dist);
const text = files.filter(path => /\.(html|css|js|xml|txt)$/.test(path));
const sizes = text.map(path => {
  const data = readFileSync(path);
  return { file: relative(dist, path), bytes: data.length, gzip: gzipSync(data).length, brotli: brotliCompressSync(data).length };
});
for (const path of files.filter(path => /\.(webp|png|jpe?g)$/.test(path))) assert.ok(statSync(path).size < 800_000, `Image budget exceeded: ${path}`);
assert.ok(!files.some(path => /\.mp4$/i.test(path)), 'Unused video in build');
const origin = 'https://flamingosandalye.com';
const sitemap = readFileSync(resolve(dist, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
const productList = readFileSync(resolve(dist, 'urunler.html'), 'utf8');
const modelUrls = [...new Set([...productList.matchAll(/href="(urun-detay\.html\?model=[^"]+)"/g)].map(([, url]) => origin + '/' + url))];
assert.deepEqual(urls.sort(), ['/', '/urunler.html', '/katalog.html', '/hakkimizda.html', '/iletisim.html'].map(path => origin + path).concat(modelUrls).sort());
assert.match(readFileSync(resolve(dist, 'robots.txt'), 'utf8'), /^Sitemap: https:\/\/flamingosandalye\.com\/sitemap\.xml$/m);
for (const size of [48, 96, 192]) {
  const filename = 'favicon-' + size + 'x' + size + '.png';
  const { format, width, height } = await sharp(resolve(dist, filename)).metadata();
  assert.deepEqual([format, width, height], ['png', size, size]);
}
for (const path of files.filter(path => path.endsWith('.html'))) {
  const html = readFileSync(path, 'utf8');
  for (const token of ['property="og:image"', 'name="twitter:card"', 'href="/favicon-192x192.png"']) assert.ok(html.includes(token), 'Missing ' + token + ': ' + path);
  assert.equal((html.match(/rel="canonical"/g) || []).length, path.endsWith('urun-detay.html') ? 0 : 1);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
  assert.equal(schema.length, path.endsWith('index.html') ? 1 : 0);
  if (schema.length) {
    const graph = JSON.parse(schema[0][1])['@graph'];
    assert.deepEqual(graph.map(item => item['@type']), ['WebSite', 'Organization']);
    assert.equal(graph[0].url, origin + '/');
    assert.equal(graph[0].publisher['@id'], graph[1]['@id']);
  }
  assert.ok(!html.includes('font-awesome'), 'Unused icon stylesheet remains');
}
mkdirSync(resolve(root, 'tmp'), { recursive: true });
const totals = sizes.reduce((sum, item) => ({ bytes: sum.bytes + item.bytes, gzip: sum.gzip + item.gzip, brotli: sum.brotli + item.brotli }), { bytes: 0, gzip: 0, brotli: 0 });
writeFileSync(resolve(root, 'tmp/performance-report.json'), JSON.stringify({ note: 'Local file budgets and compression estimates; not Lighthouse, network timing or live server compression verification.', totals, files: sizes }, null, 2));
console.log('PASS: media budgets, sitemap routes, favicon dimensions, canonical/social/schema tags. Text compression estimates:', totals);
