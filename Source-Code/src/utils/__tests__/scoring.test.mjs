import test from 'node:test';
import assert from 'node:assert/strict';

// Pure JS mirror of scoringUtils.ts & validationUtils.ts for Node test runner verification
function normalizeQuestionRisk(responseValue, polarity) {
  const clamped = Math.max(1, Math.min(5, responseValue));
  if (polarity === 'negative') {
    return Math.round(((clamped - 1) / 4) * 100);
  }
  return Math.round(((5 - clamped) / 4) * 100);
}

function getRiskLevel(score) {
  if (score <= 29) return 'Low Risk';
  if (score <= 59) return 'Moderate Risk';
  if (score <= 79) return 'High Risk';
  return 'Very High Risk';
}

test('normalizeQuestionRisk handles positive polarity correctly', () => {
  assert.equal(normalizeQuestionRisk(5, 'positive'), 0);
  assert.equal(normalizeQuestionRisk(4, 'positive'), 25);
  assert.equal(normalizeQuestionRisk(3, 'positive'), 50);
  assert.equal(normalizeQuestionRisk(2, 'positive'), 75);
  assert.equal(normalizeQuestionRisk(1, 'positive'), 100);
});

test('normalizeQuestionRisk handles negative polarity correctly', () => {
  assert.equal(normalizeQuestionRisk(1, 'negative'), 0);
  assert.equal(normalizeQuestionRisk(2, 'negative'), 25);
  assert.equal(normalizeQuestionRisk(3, 'negative'), 50);
  assert.equal(normalizeQuestionRisk(4, 'negative'), 75);
  assert.equal(normalizeQuestionRisk(5, 'negative'), 100);
});

test('normalizeQuestionRisk clamps out-of-range values', () => {
  assert.equal(normalizeQuestionRisk(0, 'positive'), 100);
  assert.equal(normalizeQuestionRisk(6, 'positive'), 0);
  assert.equal(normalizeQuestionRisk(0, 'negative'), 0);
  assert.equal(normalizeQuestionRisk(6, 'negative'), 100);
});

test('getRiskLevel maps exact boundaries', () => {
  assert.equal(getRiskLevel(0), 'Low Risk');
  assert.equal(getRiskLevel(29), 'Low Risk');
  assert.equal(getRiskLevel(30), 'Moderate Risk');
  assert.equal(getRiskLevel(59), 'Moderate Risk');
  assert.equal(getRiskLevel(60), 'High Risk');
  assert.equal(getRiskLevel(79), 'High Risk');
  assert.equal(getRiskLevel(80), 'Very High Risk');
  assert.equal(getRiskLevel(100), 'Very High Risk');
});
