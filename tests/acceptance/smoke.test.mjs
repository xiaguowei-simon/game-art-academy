import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { build as esbuild } from 'esbuild';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('dist/index.html exists and uses relative paths safe for GitHub Pages subpath hosting', () => {
  const entry = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(entry), 'Expected dist/index.html to exist');

  const html = fs.readFileSync(entry, 'utf8');
  assert.match(html, /<html/i, 'Entry HTML must contain <html> tag');
  assert.match(html, /<title>[^<]*Game Art Academy[^<]*<\/title>/i, 'Title must contain Game Art Academy');
  assert.doesNotMatch(html, /(?:src|href)="\/assets\//i, 'Assets must not use root-only /assets/ path');
  assert.doesNotMatch(html, /(?:src|href)="\/icons\//i, 'Icons must not use root-only /icons/ path');
  assert.doesNotMatch(html, /href="\/manifest\.webmanifest"/i, 'Manifest must use relative ./manifest.webmanifest');
});

test('PWA manifest, service worker, icons, and exhibition artworks exist and are valid', () => {
  const manifestPath = path.join(distDir, 'manifest.webmanifest');
  assert.ok(fs.existsSync(manifestPath), 'dist/manifest.webmanifest must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.start_url, './', 'manifest start_url must be relative ./');
  assert.equal(manifest.scope, './', 'manifest scope must be relative ./');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'manifest must list >= 2 icons');

  for (const icon of manifest.icons) {
    const iconFile = path.join(distDir, icon.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(iconFile) && fs.statSync(iconFile).size > 100, `Missing icon ${icon.src}`);
  }

  const swPath = path.join(distDir, 'sw.js');
  assert.ok(fs.existsSync(swPath), 'dist/sw.js must exist');
  const swText = fs.readFileSync(swPath, 'utf8');
  assert.match(swText, /caches\.open/, 'Service Worker must configure cache storage');

  for (const img of ['hero-museum.jpg', 'rockstar-exhibition.jpg', 'history-panorama.jpg']) {
    const p = path.join(distDir, 'artwork', img);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 10000, `Expected exhibition artwork ${img}`);
  }
});

test('Museum dataset meets all minimum counts, depth thresholds, and 100% cross-link referential integrity', async () => {
  const result = await esbuild({
    entryPoints: [path.join(root, 'src', 'data', 'index.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
  });

  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  const mod = await import(dataUrl);

  assert.ok(mod.historyEras.length >= 8, `Expected >= 8 history eras, got ${mod.historyEras.length}`);
  assert.ok(mod.allGames.length >= 50, `Expected >= 50 classic games, got ${mod.allGames.length}`);
  assert.ok(mod.creatorsData.length >= 15, `Expected >= 15 creators, got ${mod.creatorsData.length}`);
  assert.ok(mod.genresData.length >= 20, `Expected >= 20 genres, got ${mod.genresData.length}`);
  assert.equal(mod.companiesData.length, 9, `Expected exactly 9 companies, got ${mod.companiesData.length}`);
  assert.ok(mod.caseStudiesData.length >= 12, `Expected >= 12 case studies, got ${mod.caseStudiesData.length}`);
  assert.ok(mod.videoResources.length >= 20, `Expected >= 20 videos, got ${mod.videoResources.length}`);
  assert.ok(mod.designArtChapters.length >= 6, `Expected >= 6 design & art chapters`);
  assert.ok(mod.hardwarePlatforms.length >= 20, `Expected >= 20 hardware platforms`);
  assert.ok(mod.industryModules.length >= 5, `Expected >= 5 industry modules`);

  // Verify exact 9 required companies
  const expectedCompanies = [
    'nintendo',
    'sony-interactive-entertainment',
    'rockstar-games',
    'bethesda',
    'ubisoft',
    'naughty-dog',
    'bioware',
    'cd-projekt-red',
    'fromsoftware',
  ];
  const actualCompanies = mod.companiesData.map((c) => c.id);
  for (const id of expectedCompanies) {
    assert.ok(actualCompanies.includes(id), `Missing required company: ${id}`);
  }

  // Verify Rockstar Games spotlight depth & 10 Rockstar titles
  const rockstarGames = mod.allGames.filter((g) => g.category === 'rockstar');
  assert.ok(rockstarGames.length >= 10, `Expected >= 10 Rockstar games, got ${rockstarGames.length}`);
  const rockstarCo = mod.companyById.get('rockstar-games');
  assert.ok(rockstarCo?.specialDeepDive?.sections?.length >= 3, 'Rockstar company archive must include specialDeepDive');

  // Verify zero broken cross-references across Games, Companies, Creators, History, Case Studies
  const broken = [];
  for (const g of mod.allGames) {
    const totalLen =
      g.birthContext.length +
      g.coreGameplay.length +
      g.worldAndStory.length +
      g.artAndAudio.length +
      g.innovations.length +
      g.historicalImpact.length +
      g.whyStillRelevant.length;
    assert.ok(totalLen >= 450, `Game dossier ${g.id} looks too thin (${totalLen} chars)`);

    if (!mod.historyById.has(g.eraId)) broken.push(`game:${g.id} -> era:${g.eraId}`);
    for (const cid of g.companyIds) if (!mod.companyById.has(cid)) broken.push(`game:${g.id} -> company:${cid}`);
    for (const crid of g.creatorIds) if (!mod.creatorById.has(crid)) broken.push(`game:${g.id} -> creator:${crid}`);
    for (const rgid of g.relatedGameIds) if (!mod.gameById.has(rgid)) broken.push(`game:${g.id} -> game:${rgid}`);
    for (const gid of g.genreIds) if (!mod.genreById.has(gid)) broken.push(`game:${g.id} -> genre:${gid}`);
    for (const csid of g.relatedCaseStudyIds ?? []) if (!mod.caseStudyById.has(csid)) broken.push(`game:${g.id} -> case:${csid}`);
  }

  for (const co of mod.companiesData) {
    for (const gid of co.notableGameIds) if (!mod.gameById.has(gid)) broken.push(`company:${co.id} -> game:${gid}`);
    for (const crid of co.creatorIds) if (!mod.creatorById.has(crid)) broken.push(`company:${co.id} -> creator:${crid}`);
    for (const csid of co.caseStudyIds) if (!mod.caseStudyById.has(csid)) broken.push(`company:${co.id} -> case:${csid}`);
  }

  for (const cr of mod.creatorsData) {
    for (const gid of cr.notableGameIds) if (!mod.gameById.has(gid)) broken.push(`creator:${cr.id} -> game:${gid}`);
    for (const cid of cr.companyIds) if (!mod.companyById.has(cid)) broken.push(`creator:${cr.id} -> company:${cid}`);
  }

  for (const cs of mod.caseStudiesData) {
    for (const gid of cs.relatedGameIds) if (!mod.gameById.has(gid)) broken.push(`case:${cs.id} -> game:${gid}`);
    for (const cid of cs.relatedCompanyIds) if (!mod.companyById.has(cid)) broken.push(`case:${cs.id} -> company:${cid}`);
    for (const crid of cs.relatedCreatorIds) if (!mod.creatorById.has(crid)) broken.push(`case:${cs.id} -> creator:${crid}`);
  }

  assert.deepEqual(broken, [], `Found broken cross-reference IDs:\n${broken.join('\n')}`);
});
