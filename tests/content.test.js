import test from 'node:test';
import assert from 'node:assert/strict';
import { articles, categories, faqs, getCategory, services, site } from '../src/data/site.js';

test('every category and guide has a unique identifier', () => {
  assert.equal(new Set(categories.map((item) => item.id)).size, categories.length);
  assert.equal(new Set(articles.map((item) => item.slug)).size, articles.length);
});

test('guides and services refer to existing categories', () => {
  for (const item of [...articles, ...services]) assert.ok(getCategory(item.category), item.title);
  for (const article of articles) {
    assert.ok(article.sections.length > 0, article.title);
    for (const section of article.sections) assert.ok(section.heading && section.body);
  }
});

test('sample contact details and FAQs are present', () => {
  assert.ok(site.email.includes('@'));
  assert.ok(faqs.length > 0);
  for (const faq of faqs) assert.ok(faq.question && faq.answer);
});
