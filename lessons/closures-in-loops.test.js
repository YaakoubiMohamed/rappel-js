const test = require('node:test');
const assert = require('node:assert/strict');
const { generateClosureLoopSteps } = require('./closures-in-loops.js');

test('builds code text reflecting the given limit', () => {
  const lesson = generateClosureLoopSteps({ limite: 4 });
  assert.match(lesson.code, /for \(var i = 0; i < 4; i\+\+\)/);
  assert.match(lesson.code, /for \(let i = 0; i < 4; i\+\+\)/);
});

test('var: every closure points at the SAME single i box - one shared box', () => {
  const lesson = generateClosureLoopSteps({ limite: 3 });
  const varPointers = lesson.steps.filter(s => s.scene.type === 'point-arrow' && /callbackVar/.test(s.scene.varName));
  const targets = new Set(varPointers.map(s => s.scene.target));
  assert.equal(varPointers.length, 3);
  assert.equal(targets.size, 1);
});

test('let: every closure points at a DIFFERENT i box - one fresh box per iteration', () => {
  const lesson = generateClosureLoopSteps({ limite: 3 });
  const letPointers = lesson.steps.filter(s => s.scene.type === 'point-arrow' && /callbackLet/.test(s.scene.varName));
  const targets = new Set(letPointers.map(s => s.scene.target));
  assert.equal(letPointers.length, 3);
  assert.equal(targets.size, 3);
});

test('final var result is the limit repeated N times (the classic bug)', () => {
  const lesson = generateClosureLoopSteps({ limite: 3 });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.deepEqual(logs[0].scene.value, [3, 3, 3]);
});

test('final let result is 0..N-1 (the fix)', () => {
  const lesson = generateClosureLoopSteps({ limite: 3 });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.deepEqual(logs[1].scene.value, [0, 1, 2]);
});

test('predict correct answer points to let giving each iteration its own binding', () => {
  const lesson = generateClosureLoopSteps({ limite: 3 });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /let/);
});

test('declares an editable "limite" input matching its real generate() parameter', () => {
  const lesson = generateClosureLoopSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['limite']);
});
