const test = require('node:test');
const assert = require('node:assert/strict');
const { generateLoopSteps } = require('./loops-stepping.js');

test('builds code text reflecting the given limit', () => {
  const lesson = generateLoopSteps({ limite: 4 });
  assert.match(lesson.code, /i < 4/);
});

test('step count = init + 3 steps per iteration (check, log, increment) + 1 final check', () => {
  const lesson = generateLoopSteps({ limite: 3 });
  assert.equal(lesson.steps.length, 1 + 3 * 3 + 1);
});

test('the counter box goes through every value from 0 up to and including the limit', () => {
  const lesson = generateLoopSteps({ limite: 3 });
  const counterSteps = lesson.steps.filter(s => s.scene.type === 'create-box' && s.scene.varName === 'i');
  assert.deepEqual(counterSteps.map(s => s.scene.slots[0]), [0, 1, 2, 3]);
});

test('the loop body logs each value from 0 up to (not including) the limit, in order', () => {
  const lesson = generateLoopSteps({ limite: 3 });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.deepEqual(logs.map(s => s.scene.value), [0, 1, 2]);
});

test('the active line bounces back to the for-line on every condition check and increment, not just forward', () => {
  const lesson = generateLoopSteps({ limite: 2 });
  const lines = lesson.steps.map(s => s.line);
  // At least one later step must return to line 1 after line 2 was already visited -
  // proves this isn't simply monotonically increasing like every previous lesson.
  const firstLine2Index = lines.indexOf(2);
  assert.ok(lines.slice(firstLine2Index + 1).includes(1));
});

test('predict correct answer: changing < to <= runs the body one extra time', () => {
  const lesson = generateLoopSteps({ limite: 3 });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /4 fois/);
});

test('declares an editable "limite" input matching its real generate() parameter', () => {
  const lesson = generateLoopSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['limite']);
});
