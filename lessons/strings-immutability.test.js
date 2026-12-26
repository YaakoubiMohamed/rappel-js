const test = require('node:test');
const assert = require('node:assert/strict');
const { generateStringImmutabilitySteps } = require('./strings-immutability.js');

test('builds code text reflecting the given value', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'bob' });
  assert.match(lesson.code, /let prenom = "bob";/);
  assert.match(lesson.code, /prenom\.toUpperCase\(\)/);
});

test('produces exactly one step per code line, in order', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'alice' });
  const lines = lesson.code.trim().split('\n');
  assert.equal(lesson.steps.length, lines.length);
});

test('original and transformed string get TWO independent boxes, not one shared box', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'alice' });
  const createBoxSteps = lesson.steps.filter(s => s.scene.type === 'create-box');
  assert.equal(createBoxSteps.length, 2);
  assert.notEqual(createBoxSteps[0].scene.id, createBoxSteps[1].scene.id);
  // no point-arrow anywhere - this lesson never shares a box, unlike arrays-reference-sharing
  assert.equal(lesson.steps.some(s => s.scene.type === 'point-arrow'), false);
});

test('final log step shows the original value unchanged', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'alice' });
  const originalLog = lesson.steps.find(s => s.scene.type === 'log-output' && s.scene.highlightVar === 'prenom');
  assert.equal(originalLog.scene.value, 'alice');
});

test('final log step shows the uppercased value', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'alice' });
  const transformedLog = lesson.steps.find(s => s.scene.type === 'log-output' && s.scene.highlightVar === 'prenomMaj');
  assert.equal(transformedLog.scene.value, 'ALICE');
});

test('predict correct answer is that the original never changes', () => {
  const lesson = generateStringImmutabilitySteps({ value: 'alice' });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /jamais/i);
});

test('declares an editable "value" input matching its real generate() parameter', () => {
  const lesson = generateStringImmutabilitySteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['value']);
});
