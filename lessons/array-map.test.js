const test = require('node:test');
const assert = require('node:assert/strict');
const { generateMapSteps } = require('./array-map.js');

test('builds code text reflecting the given items', () => {
  const lesson = generateMapSteps({ items: [2, 4] });
  assert.match(lesson.code, /let nombres = \[2, 4\];/);
});

test('step count = 2 create-box + 2 steps per item (highlight + push) + 1 final log', () => {
  const lesson = generateMapSteps({ items: [1, 2, 3] });
  assert.equal(lesson.steps.length, 2 + 3 * 2 + 1);
});

test('the output box starts empty, then grows one squared value at a time, in order', () => {
  const lesson = generateMapSteps({ items: [2, 3, 4] });
  const pushSteps = lesson.steps.filter(s => s.scene.type === 'push-slot');
  assert.deepEqual(pushSteps.map(s => s.scene.value), [4, 9, 16]);
  const outputCreate = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'carres');
  assert.deepEqual(outputCreate.scene.slots, []);
});

test('highlights each input slot in order before pushing its result', () => {
  const lesson = generateMapSteps({ items: [2, 3] });
  const highlights = lesson.steps.filter(s => s.scene.type === 'highlight-slot');
  assert.deepEqual(highlights.map(s => s.scene.index), [0, 1]);
});

test('final log shows the fully mapped array', () => {
  const lesson = generateMapSteps({ items: [2, 3, 4] });
  const last = lesson.steps[lesson.steps.length - 1];
  assert.equal(last.scene.type, 'log-output');
  assert.deepEqual(last.scene.value, [4, 9, 16]);
});

test('predict correct answer is that the original array is untouched', () => {
  const lesson = generateMapSteps({ items: [1, 2, 3] });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /inchang/i);
});

test('declares an editable "items" input matching its real generate() parameter', () => {
  const lesson = generateMapSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['items']);
});
