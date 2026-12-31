import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from './greet.mjs';

test('greets by name', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
});

test('uses the greeting word when one is given', () => {
  assert.equal(greet('Ada', 'Good evening'), 'Good evening, Ada!');
});

test('says Hello when the greeting word is empty', () => {
  assert.equal(greet('Ada', ''), 'Hello, Ada!');
});
