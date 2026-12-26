const test = require('node:test');
const assert = require('node:assert/strict');
const { generateReduceSteps } = require('./array-reduce.js');

test('builds code text reflecting the given items', () => {
  const lesson = generateReduceSteps({ items: [2, 3] });
  assert.match(lesson.code, /let nombres = \[2, 3\];/);
});

test('accumulator starts at the given initial value', () => {
  const lesson = generateReduceSteps({ items: [1, 2, 3] });
  const firstAccStep = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'acc');
  assert.equal(firstAccStep.scene.slots[0], 0);
});

test('accumulator updates once per item, running total in order', () => {
  const lesson = generateReduceSteps({ items: [1, 2, 3] });
  const accSteps = lesson.steps.filter(s => s.scene.type === 'create-box' && s.scene.varName === 'acc');
  // first is the initial 0, then one per item: running totals 1, 3, 6
  assert.deepEqual(accSteps.map(s => s.scene.slots[0]), [0, 1, 3, 6]);
});

test('highlights each input slot in order, same technique as array-map.js', () => {
  const lesson = generateReduceSteps({ items: [5, 6, 7] });
  const highlights = lesson.steps.filter(s => s.scene.type === 'highlight-slot');
  assert.deepEqual(highlights.map(s => s.scene.index), [0, 1, 2]);
});

test('final log shows the total sum', () => {
  const lesson = generateReduceSteps({ items: [1, 2, 3, 4] });
  const last = lesson.steps[lesson.steps.length - 1];
  assert.equal(last.scene.type, 'log-output');
  assert.equal(last.scene.value, 10);
});

test('predict correct answer is that without an initial value, reduce starts from the first element', () => {
  const lesson = generateReduceSteps({ items: [1, 2, 3] });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /premier/i);
});

test('declares an editable "items" input matching its real generate() parameter', () => {
  const lesson = generateReduceSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['items']);
});
