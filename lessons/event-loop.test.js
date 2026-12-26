const test = require('node:test');
const assert = require('node:assert/strict');
const { generateEventLoopSteps } = require('./event-loop.js');

test('creates exactly 4 labeled regions: call stack, Web APIs, microtask queue, task queue', () => {
  const lesson = generateEventLoopSteps();
  const boxes = lesson.steps.filter(s => s.scene.type === 'create-box');
  assert.equal(boxes.length, 4);
  assert.ok(boxes.every(b => typeof b.scene.label === 'string' && b.scene.label.length > 0));
});

test('setTimeout\'s callback goes to Web APIs, never directly to a queue', () => {
  const lesson = generateEventLoopSteps();
  const webApiId = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.label.includes('Web APIs')).scene.id;
  const firstPushToWebApi = lesson.steps.find(s => s.scene.type === 'push-slot' && s.scene.target === webApiId);
  assert.match(firstPushToWebApi.scene.value, /setTimeout/);
});

test('an already-resolved Promise\'s callback goes DIRECTLY to the microtask queue, skipping Web APIs', () => {
  const lesson = generateEventLoopSteps();
  const microId = lesson.steps.find(s => s.scene.type === 'create-box' && s.scene.label.includes('microt')).scene.id;
  const pushToMicro = lesson.steps.find(s => s.scene.type === 'push-slot' && s.scene.target === microId);
  assert.match(pushToMicro.scene.value, /then/);
});

test('the microtask (Promise) callback runs before the macrotask (setTimeout) callback, even with a 0ms delay', () => {
  const lesson = generateEventLoopSteps();
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output').map(s => s.scene.value);
  const promiseIndex = logs.findIndex(v => /promise/i.test(v));
  const timeoutIndex = logs.findIndex(v => /setTimeout/i.test(v));
  assert.ok(promiseIndex < timeoutIndex, 'promise callback must log before the setTimeout callback');
});

test('synchronous logs happen before either callback - classic sync-then-microtask-then-macrotask order', () => {
  const lesson = generateEventLoopSteps();
  const logs = lesson.steps.filter(s => s.scene.type === 'log-output').map(s => s.scene.value);
  assert.match(logs[0], /sync start/);
  assert.match(logs[1], /sync end/);
  assert.match(logs[2], /promise/i);
  assert.match(logs[3], /setTimeout/i);
});

test('predict correct answer: microtasks always run before macrotasks, regardless of the timer delay', () => {
  const lesson = generateEventLoopSteps();
  assert.match(lesson.predict.options[lesson.predict.correctIndex], /toujours/i);
});

test('no editable inputs - this lesson is a fixed canonical example, not parametrized', () => {
  const lesson = generateEventLoopSteps();
  assert.deepEqual(lesson.inputs, []);
});
