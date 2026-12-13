import assert from 'node:assert/strict';
import test from 'node:test';
import { createExampleProject } from '@srs/domain';
import { parseProjectFile, serializeProjectFile } from './projectStore.ts';

test('round trips a complete project file', () => {
  const project = createExampleProject();
  const imported = parseProjectFile(serializeProjectFile(project));

  assert.deepEqual(imported, project);
});

test('rejects unsupported project files', () => {
  assert.throws(
    () => parseProjectFile('{"format":"other-tool","version":1}'),
    /format or version is not supported/,
  );
});
