const test = require('node:test');
const assert = require('node:assert/strict');
const { generateThisBindingSteps } = require('./objects-this-binding.js');

test('builds code text reflecting the given value', () => {
  const lesson = generateThisBindingSteps({ value: 'Rex' });
  assert.match(lesson.code, /nom: "Rex"/);
});

test('produces exactly one step per code line, in order', () => {
  // Lines 4 and 5 (the two calls) each need two steps: resolve `this`, then log the result.
  const lesson = generateThisBindingSteps({ value: 'Felix' });
  const lines = lesson.code.trim().split('\n');
  assert.equal(lesson.steps.length, lines.length + 2);
});

test('calling the normal method points `this` at the object itself', () => {
  const lesson = generateThisBindingSteps({ value: 'Felix' });
  const objectBoxId = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'chat').scene.id;
  const thisToObject = lesson.steps.find(s => s.scene.type === 'point-arrow' && s.scene.varName === 'this');
  assert.equal(thisToObject.scene.target, objectBoxId);
});

test('calling the arrow method points `this` at a DIFFERENT box, never the object', () => {
  const lesson = generateThisBindingSteps({ value: 'Felix' });
  const objectBoxId = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'chat').scene.id;
  const arrowThisBox = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'this');
  assert.notEqual(arrowThisBox.scene.id, objectBoxId);
});

test('normal method call logs the property value; arrow method call logs undefined', () => {
  const lesson = generateThisBindingSteps({ value: 'Felix' });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.equal(logs.length, 2);
  assert.equal(logs[0].scene.value, 'Felix');
  assert.equal(logs[1].scene.value, undefined);
});

test('predict correct answer is that the arrow keeps pointing where it was written, not at chat', () => {
  const lesson = generateThisBindingSteps({ value: 'Felix' });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /écrite/i);
});

test('declares an editable "value" input matching its real generate() parameter', () => {
  const lesson = generateThisBindingSteps();
  assert.deepEqual(lesson.inputs.map(i => i.key), ['value']);
});
