const test = require('node:test');
const assert = require('node:assert/strict');
const { generateArrayReferenceSteps } = require('./arrays-reference-sharing.js');

test('builds code text reflecting the given items and pushed value', () => {
  const lesson = generateArrayReferenceSteps({ items: ['a', 'b'], pushValue: 'c' });
  assert.match(lesson.code, /let fruits = \["a", "b"\];/);
  assert.match(lesson.code, /panier\.push\("c"\);/);
});

test('produces exactly one step per code line, in order', () => {
  const lesson = generateArrayReferenceSteps({ items: ['pomme', 'banane'], pushValue: 'kiwi' });
  const lines = lesson.code.trim().split('\n');
  assert.equal(lesson.steps.length, lines.length);
  assert.deepEqual(lesson.steps.map(s => s.line), [1, 2, 3, 4, 5, 6]);
});

test('step 2 points panier at the SAME box as fruits, not a new one', () => {
  const lesson = generateArrayReferenceSteps({ items: ['pomme', 'banane'], pushValue: 'kiwi' });
  const step2 = lesson.steps[1];
  assert.equal(step2.scene.type, 'point-arrow');
  assert.equal(step2.scene.target, lesson.steps[0].scene.id);
});

test('push then pop returns the array to its original length, shown in the final log step', () => {
  const lesson = generateArrayReferenceSteps({ items: ['pomme', 'banane'], pushValue: 'kiwi' });
  const lastStep = lesson.steps[5];
  assert.equal(lastStep.scene.type, 'log-output');
  assert.equal(lastStep.scene.value, 2);
});

test('predict question answer key matches items.length + 1', () => {
  const lesson = generateArrayReferenceSteps({ items: ['x', 'y', 'z'], pushValue: 'w' });
  assert.equal(lesson.predict.options[lesson.predict.correctIndex], 4);
});

test('declares editable inputs matching its real generate() parameters, so "Appliquer" actually does something', () => {
  const lesson = generateArrayReferenceSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key).sort(), ['items', 'pushValue']);
});
