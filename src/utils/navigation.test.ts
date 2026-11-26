import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSectionIdFromHref,
  isCreditsHref,
  resolvePageFromLocation,
} from './navigation';

test('isCreditsHref detects credits routes accurately', () => {
  assert.equal(isCreditsHref('#credits'), true);
  assert.equal(isCreditsHref('#/credits'), true);
  assert.equal(isCreditsHref('/credits'), true);
  assert.equal(isCreditsHref('#vision'), false);
  assert.equal(isCreditsHref('#contact'), false);
});

test('resolvePageFromLocation resolves credits from hash or pathname', () => {
  assert.equal(resolvePageFromLocation('/', '#credits'), 'credits');
  assert.equal(resolvePageFromLocation('/', '#/credits'), 'credits');
  assert.equal(resolvePageFromLocation('/credits', ''), 'credits');
  assert.equal(resolvePageFromLocation('/', '#vision'), 'home');
  assert.equal(resolvePageFromLocation('/', ''), 'home');
});

test('getSectionIdFromHref extracts section IDs for home page scrolling', () => {
  assert.equal(getSectionIdFromHref('#vision'), 'vision');
  assert.equal(getSectionIdFromHref('#studio'), 'studio');
  assert.equal(getSectionIdFromHref('#contact'), 'contact');
  assert.equal(getSectionIdFromHref('#hero'), 'hero');
  assert.equal(getSectionIdFromHref('#credits'), null);
  assert.equal(getSectionIdFromHref('/credits'), null);
});
