import test from 'node:test';
import assert from 'node:assert/strict';
import { add, minus, times, divide } from '../src/calculator.js';

test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, 1), -1);
});

test('minus positive numbers', () => {
  assert.equal(minus(4, 3), 1);
});

test('minus negative numbers', () => {
  assert.equal(minus(2, 4), -2);
});

test('times positive numbers', () => {
  assert.equal(times(3, 4), 12);
});

test('times negative numbers', () => {
  assert.equal(times(2, -4), -8);
});

test('divide positive numbers', () => {
  assert.equal(divide(6, 2), 3);
});

test('divide negative numbers', () => {
  assert.equal(divide(9, -3), -3);
});
