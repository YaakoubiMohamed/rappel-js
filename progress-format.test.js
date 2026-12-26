const test = require('node:test');
const assert = require('node:assert/strict');
const { lessonBonusPercent } = require('./progress-format.js');

test('no lessons completed yet gives no bonus', () => {
  assert.equal(lessonBonusPercent(0, 3), 0);
});

test('all lessons completed gives the full 50-point bonus', () => {
  assert.equal(lessonBonusPercent(3, 3), 50);
  assert.equal(lessonBonusPercent(1, 1), 50);
});

test('partial completion is proportional, rounded to a whole percent', () => {
  assert.equal(lessonBonusPercent(1, 3), 17); // round(16.666...)
  assert.equal(lessonBonusPercent(2, 3), 33); // round(33.333...)
});

test('a section with zero lessons never divides by zero or returns NaN', () => {
  assert.equal(lessonBonusPercent(0, 0), 0);
});

test('completedCount can never push the bonus above 50, even if miscounted higher than total', () => {
  assert.equal(lessonBonusPercent(5, 3), 50);
});
