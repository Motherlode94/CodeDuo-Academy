// The security policy of each page, and what the pages must respect for it to hold.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const pages = readdirSync(new URL('..', import.meta.url)).filter(file => file.endsWith('.html')).sort();
const rules = Object.fromEntries([...read('_headers').matchAll(/^(\/\S*)\n((?:  .+\n?)+)/gm)].map(([, route, body]) => [route, body.match(/Content-Security-Policy: (.+)/)?.[1]]));
const routesOf = page => page === 'index.html' ? ['/', '/index.html'] : ['/' + page.replace(/\.html$/, ''), '/' + page];
const scriptSrc = policy => policy.match(/script-src ([^;]+)/)[1];
// Pages whose own design needs scripts written in HTML: the sandbox of the project workshop, and the stand-alone studio page.
const INLINE = ['atelier-projet.html', 'JACK22-STUDIO-LOT8.9-ORBITE.html'];

test('no policy on /*: two matching rules would be added together', () => {
  assert.equal(rules['/*'], undefined);
});

test('every page has a policy at both of its addresses', () => {
  assert.ok(pages.length >= 12);
  for (const page of pages) for (const route of routesOf(page)) {
    assert.ok(rules[route], `${route} has no Content-Security-Policy in _headers`);
    assert.match(rules[route], /default-src 'self'/);
    assert.match(rules[route], /object-src 'none'/);
  }
});

test('only the two pages that need it allow scripts written in HTML', () => {
  for (const page of pages) for (const route of routesOf(page)) {
    assert.equal(scriptSrc(rules[route]), INLINE.includes(page) ? "'self' 'unsafe-inline'" : "'self'", route);
  }
});

test('the other pages write no script or handler in their HTML', () => {
  for (const page of pages.filter(page => !INLINE.includes(page))) {
    assert.doesNotMatch(read(page), /<script(?![^>]*\ssrc=)|\son[a-z]+\s*=\s*["']/, page);
  }
});

test('nothing is loaded from another site: Prism and the fonts are served from vendor/', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /<(script|link)[^>]+(src|href)=["']https?:/, page);
  assert.doesNotMatch(read('css/style.css'), /fonts\.googleapis|@import url\(['"]?https?:/);
  for (const [, file] of read('vendor/fonts/fonts.css').matchAll(/url\(\.\/([^)]+)\)/g)) read('vendor/fonts/' + file.split('/')[0] + '/LICENSE');
  assert.match(read('vendor/prism/LICENSE'), /MIT/);
  assert.match(read('THIRD_PARTY_NOTICES.md'), /Prism 1\.29\.0/);
});

test('the sandbox of the workshop keeps its own policy: no connection, no access to the site', () => {
  const source = read('js/project-workspace.js');
  assert.match(source, /default-src 'none'; connect-src 'none'/);
  assert.match(source, /<meta http-equiv="Content-Security-Policy"/);
});

test('the version is declared', () => {
  assert.match(JSON.parse(read('package.json')).version, /^\d+\.\d+\.\d+$/);
});
