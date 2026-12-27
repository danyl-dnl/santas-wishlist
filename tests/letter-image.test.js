import test from 'node:test';
import assert from 'node:assert/strict';
import { letterFilename, wrapText } from '../src/letterImage.js';

const context = { measureText: text => ({ width: Array.from(text).length }) };

test('letter filenames contain a safe child name and PNG extension', () => {
  assert.equal(letterFilename(' Maya / Rao '), 'santa-letter-Maya-Rao.png');
  assert.equal(letterFilename('आशा'), 'santa-letter-आशा.png');
  assert.equal(letterFilename('../'), 'santa-letter-wishlist.png');
});

test('letter wrapping preserves paragraphs and splits long words', () => {
  assert.deepEqual(wrapText(context, 'Hello world\n\nabcdefghi', 4), ['Hell', 'o', 'worl', 'd', '', 'abcd', 'efgh', 'i']);
  assert.deepEqual(wrapText(context, 'one two three', 7), ['one two', 'three']);
});
