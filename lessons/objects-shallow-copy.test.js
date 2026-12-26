const test = require('node:test');
const assert = require('node:assert/strict');
const { generateShallowCopySteps } = require('./objects-shallow-copy.js');

test('builds code text reflecting the given values', () => {
  const lesson = generateShallowCopySteps({ nom: 'Marc', ville: 'Lille' });
  assert.match(lesson.code, /nom: "Marc"/);
  assert.match(lesson.code, /ville: "Lille"/);
});

test('original and copie are two DIFFERENT top-level boxes', () => {
  const lesson = generateShallowCopySteps({ nom: 'Alice', ville: 'Paris' });
  const originalBox = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'original').scene.id;
  const copieBox = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.varName === 'copie').scene.id;
  assert.notEqual(originalBox, copieBox);
});

test('original.adresse and copie.adresse point at the SAME nested box - the shallow-copy pitfall', () => {
  const lesson = generateShallowCopySteps({ nom: 'Alice', ville: 'Paris' });
  const originalAdresse = lesson.steps.find(s => s.scene.varName === 'original.adresse').scene.id ?? lesson.steps.find(s => s.scene.varName === 'original.adresse').scene.target;
  const copieAdresseStep = lesson.steps.find(s => s.scene.varName === 'copie.adresse');
  const copieAdresseTarget = copieAdresseStep.scene.target ?? copieAdresseStep.scene.id;
  assert.equal(copieAdresseTarget, originalAdresse);
});

test('original.nom is untouched after copie.nom is reassigned', () => {
  const lesson = generateShallowCopySteps({ nom: 'Alice', ville: 'Paris' });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.equal(logs[0].scene.value, 'Alice');
});

test('original.adresse.ville DOES change after copie.adresse.ville is reassigned - the shared nested box leaks through', () => {
  const lesson = generateShallowCopySteps({ nom: 'Alice', ville: 'Paris' });
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output');
  assert.equal(logs[1].scene.value, 'Lyon');
});

test('predict correct answer is that a plain assignment (no spread) shares everything', () => {
  const lesson = generateShallowCopySteps({ nom: 'Alice', ville: 'Paris' });
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /partag/i);
});

test('declares editable inputs matching its real generate() parameters', () => {
  const lesson = generateShallowCopySteps();
  assert.deepEqual(lesson.inputs.map(i => i.key).sort(), ['nom', 'ville']);
});
