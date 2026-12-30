import { FIXTURE_TYPES, formatShelfCode } from '@shelfviz/shared';
import { describe, expect, it } from 'vitest';

describe('web shared integration', () => {
  it('exposes the 7 canonical fixture types and S1 top-level code formatter', () => {
    expect(FIXTURE_TYPES).toHaveLength(7);
    expect(formatShelfCode('Z1-A01-R01', 1)).toBe('Z1-A01-R01-S1');
  });
});
