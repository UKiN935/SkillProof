import test from 'node:test';
import assert from 'node:assert/strict';
import { apiRequest } from './testHelper.js';

test('Review & Rubric Evaluation Suite', async (t) => {
  const reviewerToken = 'demo-token-jordan-reviewer-st1';
  const candidateToken = 'demo-token-alex-candidate-st1';

  let reviewItemId = 'rev-item-1';

  await t.test('GET /api/reviews - returns review queue for reviewer', async () => {
    const res = await apiRequest('/reviews', { token: reviewerToken });
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data.reviews));
  });

  await t.test('GET /api/reviews - candidate is forbidden from accessing queue', async () => {
    const res = await apiRequest('/reviews', { token: candidateToken });
    assert.equal(res.status, 403);
    assert.equal(res.body.success, false);
  });

  await t.test('PUT /api/reviews/:id/draft - validates rubric scores are integers between 0 and 5', async () => {
    const res = await apiRequest(`/reviews/${reviewItemId}/draft`, {
      method: 'PUT',
      token: reviewerToken,
      body: {
        rubric: {
          codeQuality: 6, // Invalid (>5)
          technicalUnderstanding: 5,
          problemSolving: 5,
          projectFunctionality: 5,
          evidenceQuality: 5,
          communication: 5
        }
      }
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
    assert.match(res.body.error, /between 0 and 5/);
  });

  await t.test('PUT /api/reviews/:id/draft - successfully saves draft with valid rubric', async () => {
    const res = await apiRequest(`/reviews/${reviewItemId}/draft`, {
      method: 'PUT',
      token: reviewerToken,
      body: {
        rubric: {
          codeQuality: 5,
          technicalUnderstanding: 5,
          problemSolving: 4,
          projectFunctionality: 5,
          evidenceQuality: 4,
          communication: 4
        },
        strengths: ['Exemplary modularity', 'Robust benchmarks'],
        areasForImprovement: ['Extend documentation'],
        overallFeedback: 'High quality implementation.'
      }
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.review.totalScore, 27);
    assert.equal(res.body.data.review.percentage, 90);
  });

  await t.test('POST /api/reviews/:id/publish - creates verified evaluation report', async () => {
    const res = await apiRequest(`/reviews/${reviewItemId}/publish`, {
      method: 'POST',
      token: reviewerToken,
      body: {
        rubric: {
          codeQuality: 5,
          technicalUnderstanding: 5,
          problemSolving: 5,
          projectFunctionality: 5,
          evidenceQuality: 4,
          communication: 5
        },
        strengths: ['Jepsen chaos verification', 'Clear concurrency primitives'],
        areasForImprovement: ['Multi-raft sharding'],
        overallFeedback: 'Verified with excellence.'
      }
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.report.totalScore, 29);
    assert.equal(res.body.data.report.percentage, 97);
  });
});
