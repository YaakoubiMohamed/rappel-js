const test = require('node:test');
const assert = require('node:assert/strict');
const { generateCallStackSteps } = require('./call-stack.js');

test('builds code text reflecting the given arguments', () => {
  const lesson = generateCallStackSteps({ a: 5, b: 1 });
  assert.match(lesson.code, /addAndDouble\(5, 1\)/);
});

test('exactly one call-stack box is created, never a second one', () => {
  const lesson = generateCallStackSteps({ a: 2, b: 3 });
  const boxes = lesson.steps.filter(s => s.scene.type === 'create-box');
  assert.equal(boxes.length, 1);
});

test('frames push in call order: addAndDouble first, then double, nested on top', () => {
  const lesson = generateCallStackSteps({ a: 2, b: 3 });
  const pushes = lesson.steps.filter(s => s.scene.type === 'push-slot');
  assert.deepEqual(pushes.map(s => s.scene.value), ['addAndDouble(2, 3)', 'double(5)']);
});

test('frames pop in LIFO order: double (called last) returns and pops first', () => {
  const lesson = generateCallStackSteps({ a: 2, b: 3 });
  const lastPushIndex = lesson.steps.findIndex(s => s.scene.type === 'push-slot' && s.scene.value === 'double(5)');
  const firstPopIndex = lesson.steps.findIndex(s => s.scene.type === 'pop-slot');
  assert.ok(firstPopIndex > lastPushIndex, 'the first pop must come after BOTH pushes, not between them');
});

test('final log shows the fully computed result', () => {
  const lesson = generateCallStackSteps({ a: 2, b: 3 });
  const last = lesson.steps[lesson.steps.length - 1];
  assert.equal(last.scene.type, 'log-output');
  assert.equal(last.scene.value, 10);
});

test('predict correct answer is that an error unwinds (pops) the caller frames too', () => {
  const lesson = generateCallStackSteps({ a: 2, b: 3 });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /retirée|remonte/i);
});

test('declares editable inputs matching its real generate() parameters', () => {
  const lesson = generateCallStackSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key).sort(), ['a', 'b']);
});
