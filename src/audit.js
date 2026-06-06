export function evaluateCapability(capability) {
  const checks = capability.checks ?? [];
  const passed = checks.filter((check) => check.status === 'pass').length;
  const blocked = checks.filter((check) => check.status === 'blocked').length;
  const failed = checks.filter((check) => check.status === 'fail').length;
  const total = checks.length;

  let status = 'unknown';
  if (total === 0) status = 'unknown';
  else if (blocked > 0) status = 'blocked';
  else if (failed > 0) status = 'needs-work';
  else if (passed === total) status = 'functional';

  return {
    name: capability.name,
    owner: capability.owner ?? 'unassigned',
    status,
    passed,
    failed,
    blocked,
    total,
    next: capability.next ?? null,
  };
}

export function evaluateMatrix(matrix) {
  const capabilities = (matrix.capabilities ?? []).map(evaluateCapability);
  const counts = capabilities.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] ?? 0) + 1;
    return acc;
  }, {});

  return {
    project: matrix.project ?? 'Agent Runtime Capability Matrix',
    generatedAt: new Date().toISOString(),
    capabilities,
    counts,
    readiness: capabilities.length > 0 && capabilities.every((item) => item.status === 'functional')
      ? 'ready'
      : 'not-ready',
  };
}

export function toMarkdown(report) {
  const rows = report.capabilities.map((item) => (
    `| ${item.name} | ${item.owner} | ${item.status} | ${item.passed}/${item.total} | ${item.next ?? ''} |`
  ));

  return [
    `# ${report.project}`,
    '',
    `**Readiness:** ${report.readiness}`,
    '',
    '| Capability | Owner | Status | Checks | Next |',
    '| --- | --- | --- | ---: | --- |',
    ...rows,
    '',
    '## Counts',
    '',
    ...Object.entries(report.counts).map(([status, count]) => `- ${status}: ${count}`),
    '',
  ].join('\n');
}
