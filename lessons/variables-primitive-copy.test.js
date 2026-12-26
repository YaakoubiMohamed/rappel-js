const test = require('node:test');
const assert = require('node:assert/strict');
const { generateVariableCopySteps } = require('./variables-primitive-copy.js');

test('builds code text reflecting the given value and delta', () => {
  const lesson = generateVariableCopySteps({ value: 10, delta: 5 });
  assert.match(lesson.code, /let score = 10;/);
  assert.match(lesson.code, /scoreCopie = scoreCopie \+ 5;/);
});

test('produces exactly one step per code line, in order', () => {
  const lesson = generateVariableCopySteps({ value: 10, delta: 5 });
  const lines = lesson.code.trim().split('\n');
  assert.equal(lesson.steps.length, lines.length);
});

test('score and scoreCopie get two independent boxes from the start, never shared', () => {
  const lesson = generateVariableCopySteps({ value: 10, delta: 5 });
  const createBoxSteps = lesson.steps.filter(s => s.scene.type === 'create-box');
  const scoreBoxId = createBoxSteps.find(s => s.scene.varName === 'score').scene.id;
  const scoreCopieBoxIds = new Set(createBoxSteps.filter(s => s.scene.varName === 'scoreCopie').map(s => s.scene.id));
  // scoreCopie's box (even reassigned later, same id reused) is never score's box.
  assert.equal(scoreCopieBoxIds.has(scoreBoxId), false);
  assert.equal(lesson.steps.some(s => s.scene.type === 'point-arrow'), false);
});

test('reassigning scoreCopie never changes the value in score\'s own box', () => {
  const lesson = generateVariableCopySteps({ value: 10, delta: 5 });
  const originalLog = lesson.steps.find(s => s.scene.type === 'log-output' && s.scene.highlightVar === 'score');
  const copyLog = lesson.steps.find(s => s.scene.type === 'log-output' && s.scene.highlightVar === 'scoreCopie');
  assert.equal(originalLog.scene.value, 10);
  assert.equal(copyLog.scene.value, 15);
});

test('predict links back to the arrays lesson: arrays/objects share a box, primitives do not', () => {
  const lesson = generateVariableCopySteps({ value: 10, delta: 5 });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /partagent/i);
});

test('declares editable inputs matching its real generate() parameters', () => {
  const lesson = generateVariableCopySteps();
  assert.deepEqual(lesson.inputs.map(i => i.key).sort(), ['delta', 'value']);
});
