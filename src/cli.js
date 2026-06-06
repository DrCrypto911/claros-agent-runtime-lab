#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { evaluateMatrix, toMarkdown } from './audit.js';

function usage() {
  console.error('Usage: agent-audit <capabilities.json> [--format json|markdown]');
  process.exit(1);
}

const [file, ...args] = process.argv.slice(2);
if (!file) usage();

const formatIndex = args.indexOf('--format');
const format = formatIndex >= 0 ? args[formatIndex + 1] : 'json';
if (!['json', 'markdown'].includes(format)) usage();

const matrix = JSON.parse(readFileSync(file, 'utf8'));
const report = evaluateMatrix(matrix);

if (format === 'markdown') {
  console.log(toMarkdown(report));
} else {
  console.log(JSON.stringify(report, null, 2));
}
