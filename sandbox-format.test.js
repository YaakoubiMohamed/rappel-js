const test = require('node:test');
const assert = require('node:assert/strict');
const { formatConsoleArgs } = require('./sandbox-format.js');

test('formats primitive args as plain strings, space-joined', () => {
  assert.equal(formatConsoleArgs(['hello', 1, true]), 'hello 1 true');
});

test('formats object/array args as JSON', () => {
  assert.equal(formatConsoleArgs([{ a: 1 }]), '{\n  "a": 1\n}');
  assert.equal(formatConsoleArgs([[1, 2, 3]]), '[\n  1,\n  2,\n  3\n]');
});

test('formats undefined and null explicitly, not as empty string', () => {
  assert.equal(formatConsoleArgs([undefined]), 'undefined');
  assert.equal(formatConsoleArgs([null]), 'null');
});

test('empty args list formats as empty string', () => {
  assert.equal(formatConsoleArgs([]), '');
});
