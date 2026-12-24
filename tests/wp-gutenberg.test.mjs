import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const THEME = path.join(ROOT, 'skyriders-wp-theme');

const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '');

test('GUT-1: On wordpress-gutenberg branch and core theme files exist', () => {
  const branch = execSync('git rev-parse --abbrev-ref HEAD', { cwd: ROOT, encoding: 'utf8' }).trim();
  assert.equal(branch, 'wordpress-gutenberg', `Expected branch wordpress-gutenberg, got ${branch}`);

  assert.ok(fs.existsSync(path.join(THEME, 'style.css')), 'style.css must exist');
  assert.ok(fs.existsSync(path.join(THEME, 'theme.json')), 'theme.json must exist');
  assert.ok(fs.existsSync(path.join(THEME, 'functions.php')), 'functions.php must exist');

  const tj = JSON.parse(read(path.join(THEME, 'theme.json')));
  assert.equal(tj.version, 3, 'theme.json must be schema v3');
});

test('GUT-2: functions.php hides Blog Posts and enqueues theme.css, GSAP, Swiper, and skyriders-wp.js', () => {
  const fn = read(path.join(THEME, 'functions.php'));
  assert.ok(fn.includes("remove_menu_page( 'edit.php' )") || fn.includes("remove_menu_page('edit.php')"), 'Must hide Blog Posts admin menu');
  assert.ok(fn.includes('theme.css'), 'Must enqueue theme.css');
  assert.ok(fn.includes('gsap'), 'Must enqueue GSAP');
  assert.ok(fn.includes('swiper'), 'Must enqueue Swiper.js');
  assert.ok(fn.includes('skyriders-wp.js'), 'Must enqueue skyriders-wp.js');
});

test('GUT-3: inc/post-types.php registers sr_location and sr_tour CPTs with Location association', () => {
  const cpt = read(path.join(THEME, 'inc', 'post-types.php'));
  assert.ok(cpt.includes('sr_location'), 'Must register sr_location CPT');
  assert.ok(cpt.includes('sr_tour'), 'Must register sr_tour CPT');
  for (const field of ['_sr_location_id', '_sr_price', '_sr_duration', '_sr_airport']) {
    assert.ok(cpt.includes(field), `Must register tour meta field ${field}`);
  }
});

test('GUT-4: Templates and patterns use native editable Gutenberg blocks (NO wp:html lock-in)', () => {
  const dirs = [path.join(THEME, 'templates'), path.join(THEME, 'patterns')];
  for (const dir of dirs) {
    assert.ok(fs.existsSync(dir), `Directory must exist: ${dir}`);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html') || f.endsWith('.php'));
    assert.ok(files.length > 0, `No files found in ${dir}`);
    for (const f of files) {
      const content = read(path.join(dir, f));
      assert.ok(!content.includes('<!-- wp:html'), `${f} must NOT use <!-- wp:html -->; use native editable Gutenberg blocks`);
      assert.match(content, /<!--\s*wp:(group|cover|heading|paragraph|image|buttons|pattern|template-part|details|query)/, `${f} must use native Gutenberg blocks`);
    }
  }
});

test('GUT-5: All 4 page templates and 3 template parts exist', () => {
  for (const t of ['index.html', 'front-page.html', 'single-sr_location.html', 'single-sr_tour.html']) {
    assert.ok(fs.existsSync(path.join(THEME, 'templates', t)), `Missing template: templates/${t}`);
  }
  for (const p of ['header.html', 'header-tour.html', 'footer.html']) {
    assert.ok(fs.existsSync(path.join(THEME, 'parts', p)), `Missing template part: parts/${p}`);
  }
});

test('GUT-6: All 17 reusable Gutenberg Block Patterns exist under SkyRiders category', () => {
  const dir = path.join(THEME, 'patterns');
  assert.ok(fs.existsSync(dir), 'patterns/ directory must exist');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.php'));
  assert.ok(files.length >= 17, `Expected at least 17 patterns, found ${files.length}`);
  for (const f of files) {
    const content = read(path.join(dir, f));
    assert.match(content, /Title:/, `patterns/${f} missing Title header`);
    assert.match(content, /Slug:\s*skyriders\//, `patterns/${f} missing Slug: skyriders/...`);
    assert.match(content, /Categories:\s*skyriders/, `patterns/${f} missing Categories: skyriders`);
  }
});

test('GUT-7: skyriders-wp.js preserves GSAP animations and Swiper.js carousels', () => {
  const js = read(path.join(THEME, 'assets', 'js', 'skyriders-wp.js'));
  assert.ok(js.includes('gsap'), 'skyriders-wp.js must include GSAP animations');
  assert.ok(js.includes('Swiper'), 'skyriders-wp.js must initialize Swiper.js carousels');
});
