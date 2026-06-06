import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCapability, evaluateMatrix, toMarkdown } from '../src/audit.js';

test('marks a fully passing capability functional', () => {
  const result = evaluateCapability({
    name: 'Browser runtime',
    checks: [
      { name: 'installed', status: 'pass' },
      { name: 'renders', status: 'pass' },
    ],
  });

  assert.equal(result.status, 'functional');
  assert.equal(result.passed, 2);
});

test('blocked checks dominate readiness', () => {
  const result = evaluateCapability({
    name: 'X intake',
    checks: [
      { name: 'script compiles', status: 'pass' },
      { name: 'live API probe', status: 'blocked' },
    ],
  });

  assert.equal(result.status, 'blocked');
  assert.equal(result.blocked, 1);
});

test('matrix is not ready until every capability is functional', () => {
  const report = evaluateMatrix({
    project: 'Test matrix',
    capabilities: [
      { name: 'A', checks: [{ status: 'pass' }] },
      { name: 'B', checks: [{ status: 'fail' }] },
    ],
  });

  assert.equal(report.readiness, 'not-ready');
  assert.equal(report.counts.functional, 1);
  assert.equal(report.counts['needs-work'], 1);
});

test('markdown output includes table rows', () => {
  const markdown = toMarkdown(evaluateMatrix({
    project: 'Demo',
    capabilities: [{ name: 'Memory', owner: 'agent-a', checks: [{ status: 'pass' }] }],
  }));

  assert.match(markdown, /# Demo/);
  assert.match(markdown, /\| Memory \| agent-a \| functional \| 1\/1 \|/);
});
