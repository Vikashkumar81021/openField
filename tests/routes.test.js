import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

let server;
let App;

before(async () => {
  server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  App = (await server.ssrLoadModule('/src/App.jsx')).default;
});

after(async () => {
  await server?.close();
});

function renderRoute(path) {
  return renderToString(createElement(MemoryRouter, { initialEntries: [path] }, createElement(App)));
}

test('all main pages render their expected headings', () => {
  for (const [path, heading] of [
    ['/', 'A clearer path to'],
    ['/about', 'About us'],
    ['/information', 'Information library'],
    ['/services', 'Services &amp; support'],
    ['/faq', 'Frequently asked questions'],
    ['/contact', 'Prepare an inquiry'],
    ['/privacy', 'Privacy policy'],
    ['/missing', 'We couldn’t find that page.'],
  ]) {
    assert.ok(renderRoute(path).includes(heading), path);
  }
});

test('library filters and guide routes render the expected content', () => {
  const filtered = renderRoute('/information?category=learning-resources');
  assert.ok(filtered.includes('Build a learning plan'));
  assert.ok(!filtered.includes('Your first visit'));
  assert.ok(renderRoute('/information?q=unlikelysearchterm').includes('No guides found'));
  assert.ok(renderRoute('/information/your-first-visit').includes('Start with your question'));
  assert.ok(renderRoute('/information/missing').includes('We couldn’t find that page.'));
});

test('contact and FAQ expose accessible controls', () => {
  assert.match(renderRoute('/contact'), /type="email"/);
  assert.match(renderRoute('/faq'), /aria-expanded="true"/);
  assert.match(renderRoute('/faq'), /aria-controls="answer-0"/);
});
