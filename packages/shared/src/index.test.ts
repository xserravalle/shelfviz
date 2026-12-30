import { describe, expect, it } from 'vitest';
import {
  allowsMultiLevel,
  canViewValuation,
  convertToBaseUnits,
  formatCentsUsd,
  formatShelfCode,
  OpaqueQrTokenSchema,
  toCatalogItemDto,
} from './index.js';

describe('@shelfviz/shared invariants', () => {
  it('enforces multi-level rules across the 7 canonical fixture types', () => {
    expect(allowsMultiLevel('stand_alone_rack')).toBe(false);
    expect(allowsMultiLevel('container')).toBe(false);
    expect(allowsMultiLevel('bay')).toBe(false);
    expect(allowsMultiLevel('pegboard')).toBe(false);
    expect(allowsMultiLevel('stacked_rack')).toBe(true);
    expect(allowsMultiLevel('cabinet')).toBe(true);
    expect(allowsMultiLevel('custom_fixture', false)).toBe(false);
    expect(allowsMultiLevel('custom_fixture', true)).toBe(true);
  });

  it('formats top-down shelf codes with S1 as the physical top', () => {
    expect(formatShelfCode('Z1-A01-R01', 1)).toBe('Z1-A01-R01-S1');
    expect(formatShelfCode('Z1-A01-R01', 4)).toBe('Z1-A01-R01-S4');
    expect(() => formatShelfCode('Z1-A01-R01', 0)).toThrow(RangeError);
  });

  it('formats exact integer cents without floating-point drift', () => {
    expect(formatCentsUsd(0)).toBe('$0.00');
    expect(formatCentsUsd(1150)).toBe('$11.50');
    expect(formatCentsUsd(-2300)).toBe('-$23.00');
    expect(formatCentsUsd(4280000)).toBe('$42,800.00');
  });

  it('converts UOM quantities accurately including fractional spools/rolls', () => {
    expect(convertToBaseUnits(2, 144)).toBe(288);
    expect(convertToBaseUnits(1.5, 20)).toBe(30);
    expect(() => convertToBaseUnits(-1, 10)).toThrow(RangeError);
  });

  it('strips wholesale cost fields server-side for Associate role', () => {
    const item = {
      sku: 'SUP-TPE-30',
      name: 'Packing Tape Roll 2in',
      type: 'Standard Supply',
      quantity: 42,
      locationCode: 'Z1-A02-R01-S2',
      unitCostCents: 1150,
    };
    expect(canViewValuation('manager')).toBe(true);
    expect(canViewValuation('auditor')).toBe(true);
    expect(canViewValuation('associate')).toBe(false);
    expect(toCatalogItemDto(item, 'manager').unitCostCents).toBe(1150);
    expect('unitCostCents' in toCatalogItemDto(item, 'associate')).toBe(false);
  });

  it('accepts only opaque rk_ tokens for AR rack QR payloads', () => {
    expect(OpaqueQrTokenSchema.safeParse('rk_9f2a4c').success).toBe(true);
    expect(OpaqueQrTokenSchema.safeParse('{"sku":"SECRET","cost":500}').success).toBe(false);
  });
});
