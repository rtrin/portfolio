import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.env.ARCHIVE_BASE_URL || 'http://localhost:3101';
const read = async path => {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, path);
  return response.text();
};

test('home starts with projects without an introduction and limits current projects to approved teasers', async () => {
  const html = await read('/');
  assert.match(html, /<a[^>]*aria-label="trinhdev home"[^>]*>trinh<span>dev<\/span><\/a>/);
  assert.match(html, /<main id="main-content"><section id="building"/);
  assert.doesNotMatch(html, /class="introduction"|id="intro-heading"|class="intro-lead"|class="intro-copy"/);
  for (const text of ['Richard Trinh', 'https://www.linkedin.com/in/rtrin/', 'https://x.com/trinh_dev']) assert.ok(html.includes(text), text);
  const building = html.split('class="current-projects"')[1].split('</section>')[0];
  for (const text of ['Cozy', 'Unloop', 'Helping people reimagine their space on a budget.', 'Less doomscrolling. More time for real life.']) assert.ok(building.includes(text), text);
  assert.equal((building.match(/>Building</g) || []).length, 2);
  assert.ok(!building.includes('href='), 'No speculative current-product links');
  assert.equal((html.split('</main>')[0].match(/Business outcome: Failed/g) || []).length, 2);
  for (const text of ['Not every project', 'These didn’t work out as businesses.', 'They still belong here.', 'A note to myself', 'Not just highlights.']) assert.ok(!html.includes(text), `Remove redundant framing: ${text}`);
});

test('past-project pages retain truthful lifecycle, outcome, and approved histories', async () => {
  const koe = await read('/projects/koetalk');
  const sen = await read('/projects/senbetsu');
  for (const html of [koe, sen]) {
    for (const text of ['Lifecycle', 'Closed', 'Business outcome', 'Failed', 'What happened', 'What I’m taking with me', 'payments']) assert.ok(html.includes(text), text);
  }
  assert.ok(koe.includes('juggling schoolwork'));
  assert.ok(koe.includes('https://koetalk.com'));
  assert.ok(sen.includes('it reached 11'));
  assert.ok(sen.includes('I still use it personally'));
  assert.ok(sen.includes('https://github.com/rtrin/senbetsu'));
  assert.ok(!sen.includes('href="https://senbetsu.app'), 'Unverified domain must not be linked');
});

test('public HTML has no private project references or invented revenue', async () => {
  for (const path of ['/', '/projects/koetalk', '/projects/senbetsu']) {
    const html = await read(path);
    assert.doesNotMatch(html, /\u2014|&mdash;|&#(?:8212|x2014);|\\u2014/i, 'Use simple punctuation in page copy and metadata');
    assert.doesNotMatch(html, /ses_[a-zA-Z0-9]+|\$0 revenue/i);
    assert.doesNotMatch(html, /Sometimes they make money\.|I build things on the internet\./i);
    const githubLinks = [...html.matchAll(/href="(https:\/\/github\.com\/[^\"]+)"/g)].map(match => match[1]);
    assert.deepEqual(githubLinks, path === '/projects/senbetsu' ? ['https://github.com/rtrin/senbetsu'] : []);
    assert.ok(html.includes('<html lang="en"'));
    assert.ok(html.includes('Skip to content'));
    assert.ok(html.includes('property="og:image"'));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
    const canonical = path === '/' ? 'https://www.richardtrinh.dev' : `https://www.richardtrinh.dev${path}`;
    assert.ok(html.includes(`rel="canonical" href="${canonical}"`), path);
  }
});

test('social image, sitemap, and robots are served', async () => {
  const image = await fetch(`${base}/opengraph-image`);
  assert.equal(image.status, 200);
  assert.ok(image.headers.get('content-type')?.startsWith('image/png'));
  assert.ok((await image.arrayBuffer()).byteLength > 1000);
  const sitemap = await read('/sitemap.xml');
  assert.ok(sitemap.includes('/projects/koetalk'));
  assert.ok(sitemap.includes('/projects/senbetsu'));
  assert.ok(!sitemap.includes('lastmod'), 'No invented dates');
  assert.ok((await read('/robots.txt')).includes('Disallow: /config'));
});

test('legacy setup and file-writing endpoints are disabled in production', async () => {
  for (const [path, method] of [['/config', 'GET'], ['/api/read-config', 'GET'], ['/api/save-config', 'POST'], ['/api/upload-material', 'POST']]) {
    assert.equal((await fetch(`${base}${path}`, { method })).status, 404, `${method} ${path}`);
  }
});
