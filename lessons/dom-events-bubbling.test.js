const test = require('node:test');
const assert = require('node:assert/strict');
const { generateBubblingSteps } = require('./dom-events-bubbling.js');

test('the propagation path box lists target first, then ancestors outward, never reordered', () => {
  const lesson = generateBubblingSteps();
  const box = lesson.steps.find(s => s.scene.type === 'create-box');
  assert.deepEqual(box.scene.slots.map(s => s.split(' ')[0]), ['button#inner', 'div#outer', 'document']);
});

test('highlights the path in bubbling order: target, then up to each parent in turn', () => {
  const lesson = generateBubblingSteps();
  const highlights = lesson.steps.filter(s => s.scene.type === 'highlight-slot');
  assert.deepEqual(highlights.map(s => s.scene.index), [0, 1, 2]);
});

test('inner\'s handler logs before outer\'s - the clicked element always hears it first', () => {
  const lesson = generateBubblingSteps();
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output').map(s => s.scene.value);
  const innerIndex = logs.findIndex(v => /inner/.test(v));
  const outerIndex = logs.findIndex(v => /outer/.test(v));
  assert.ok(innerIndex < outerIndex);
});

test('document (no listener attached) produces no log line, unlike inner and outer', () => {
  const lesson = generateBubblingSteps();
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.equal(logs.length, 2); // only inner + outer, not a third for document
});

test('predict correct answer is that bubbling only goes up to parents, never down to children', () => {
  const lesson = generateBubblingSteps();
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /parent/i);
});
