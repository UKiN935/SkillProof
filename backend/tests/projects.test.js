import test from 'node:test';
import assert from 'node:assert/strict';
import { apiRequest } from './testHelper.js';

test('Project Management & Ownership Suite', async (t) => {
  const candidateToken = 'demo-token-alex-candidate-st1';
  const reviewerToken = 'demo-token-jordan-reviewer-st1';
  const adminToken = 'demo-token-admin-st1';
  let createdProjectId = '';

  await t.test('POST /api/projects - creates a project for candidate', async () => {
    const res = await apiRequest('/projects', {
      method: 'POST',
      token: candidateToken,
      body: {
        title: 'QuantumCache: High-Speed LRU Cache Engine',
        description: 'Memory-bounded LRU caching engine written in Go with atomic eviction pointers.',
        category: 'Systems',
        technologies: ['Go', 'Concurrency', 'LRU'],
        githubUrl: 'https://github.com/alexmorgan-dev/quantum-cache'
      }
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.project.title, 'QuantumCache: High-Speed LRU Cache Engine');
    assert.equal(res.body.data.project.status, 'Draft');
    createdProjectId = res.body.data.project.id;
  });

  await t.test('POST /api/projects - rejects invalid project without description', async () => {
    const res = await apiRequest('/projects', {
      method: 'POST',
      token: candidateToken,
      body: {
        title: 'Incomplete Project',
        description: ''
      }
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  await t.test('POST /api/projects/:id/submit - transitions draft to Submitted status', async () => {
    const res = await apiRequest(`/projects/${createdProjectId}/submit`, {
      method: 'POST',
      token: candidateToken
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.project.status, 'Submitted');
  });

  await t.test('DELETE /api/projects/:id - forbids non-owner from deleting', async () => {
    // Reviewer tries to delete candidate's project
    const res = await apiRequest(`/projects/${createdProjectId}`, {
      method: 'DELETE',
      token: reviewerToken
    });

    assert.equal(res.status, 403);
    assert.equal(res.body.success, false);
  });

  await t.test('PATCH /api/projects/:id/moderate - allows admin to update status', async () => {
    const res = await apiRequest(`/projects/${createdProjectId}/moderate`, {
      method: 'PATCH',
      token: adminToken,
      body: {
        status: 'Under Review'
      }
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.project.status, 'Under Review');
  });
});
