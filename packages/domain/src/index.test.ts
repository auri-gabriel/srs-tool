import assert from 'node:assert/strict';
import test from 'node:test';
import { createProjectDraft } from './index.ts';

test('creates an empty project draft with stable fields', () => {
  assert.deepEqual(createProjectDraft(), {
    title: 'Untitled SRS project',
    scope: '',
    stakeholders: [],
    glossary: [],
  });
});
