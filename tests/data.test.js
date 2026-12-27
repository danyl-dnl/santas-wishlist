import test from 'node:test';
import assert from 'node:assert/strict';
import { daysUntilChristmas, money, selectGifts, validGift, sampleGifts } from '../src/data.js';

const base = { id: 'a', name: 'Atlas', price: 100, category: 'Books', priority: 'Low', starred: false, createdAt: 1 };
const gifts = [
  base,
  { ...base, id: 'b', name: 'Bear', price: 300, category: 'Toys', priority: 'High', createdAt: 3 },
  { ...base, id: 'c', name: 'Compass', price: 200, priority: 'Medium', starred: true, createdAt: 2 },
];
const filters = { search: '', category: '', priority: '', sort: 'date' };
const ids = result => result.map(g => g.id);

test('Christmas countdown handles Christmas, year rollover and leap years', () => {
  assert.equal(daysUntilChristmas(new Date(2026, 11, 25)), 0);
  assert.equal(daysUntilChristmas(new Date(2026, 11, 24)), 1);
  assert.equal(daysUntilChristmas(new Date(2026, 11, 26)), 364);
  assert.equal(daysUntilChristmas(new Date(2028, 1, 28)), 301);
});

test('sorting pins starred gifts for every ordering', () => {
  assert.deepEqual(ids(selectGifts(gifts, filters)), ['c', 'b', 'a']);
  assert.deepEqual(ids(selectGifts(gifts, { ...filters, sort: 'price' })), ['c', 'b', 'a']);
  assert.deepEqual(ids(selectGifts(gifts, { ...filters, sort: 'priority' })), ['c', 'b', 'a']);
  assert.deepEqual(ids(selectGifts(gifts, { ...filters, sort: 'name' })), ['c', 'a', 'b']);
  assert.deepEqual(ids(gifts), ['a', 'b', 'c']);
});

test('search and filters combine without mutating the list', () => {
  assert.deepEqual(ids(selectGifts(gifts, { ...filters, search: '  ATl ' })), ['a']);
  assert.deepEqual(ids(selectGifts(gifts, { ...filters, category: 'Books', priority: 'Medium' })), ['c']);
  assert.deepEqual(selectGifts(gifts, { ...filters, category: 'Toys', priority: 'Low' }), []);
});

test('stored gifts are validated and samples are valid', () => {
  assert.equal(validGift(base), true);
  for (const invalid of [null, {}, { ...base, price: -1 }, { ...base, price: NaN }, { ...base, name: ' ' }, { ...base, priority: 'Urgent' }, { ...base, category: 'Unknown' }]) {
    assert.equal(validGift(invalid), false);
  }
  assert.ok(sampleGifts().every(validGift));
  assert.equal(money(123456.5), '₹1,23,456.5');
});
