import { getDocEditorViewMode } from '@blocksuite/affine/model';
import { describe, expect, test } from 'vitest';

describe('getDocEditorViewMode', () => {
  test('keeps edgeless mode', () => {
    expect(getDocEditorViewMode('edgeless')).toBe('edgeless');
  });

  test('maps page illustration to the page editor mode', () => {
    expect(getDocEditorViewMode('illustration')).toBe('page');
  });

  test('keeps page mode', () => {
    expect(getDocEditorViewMode('page')).toBe('page');
  });
});
