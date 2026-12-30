import { z } from 'zod';

/**
 * Canonical 7 industry-agnostic storage fixture types (ADR-004).
 */
export const FIXTURE_TYPES = [
  'stand_alone_rack',
  'stacked_rack',
  'container',
  'bay',
  'pegboard',
  'cabinet',
  'custom_fixture',
] as const;

export const FixtureTypeSchema = z.enum(FIXTURE_TYPES);
export type FixtureType = z.infer<typeof FixtureTypeSchema>;

/**
 * Architectural boundary elements excluded from bin counts, utilization %, and QR tags.
 */
export const STRUCTURE_SHAPES = [
  'wall',
  'interior_wall',
  'corner',
  'column',
  'door',
  'loading_bay',
] as const;

export const StructureShapeSchema = z.enum(STRUCTURE_SHAPES);
export type StructureShape = z.infer<typeof StructureShapeSchema>;

/**
 * RBAC roles across ShelfViz (ADR-006).
 */
export const USER_ROLES = ['admin', 'manager', 'associate', 'auditor'] as const;
export const UserRoleSchema = z.enum(USER_ROLES);
export type UserRole = z.infer<typeof UserRoleSchema>;

/**
 * Returns whether a fixture type supports multiple vertically stacked shelf levels.
 */
export function allowsMultiLevel(type: FixtureType, customMultiLevel = false): boolean {
  if (type === 'stacked_rack' || type === 'cabinet') return true;
  if (type === 'custom_fixture') return customMultiLevel;
  return false;
}

/**
 * Formats canonical shelf location code using the top-down invariant:
 * S1 = physical TOP level, S2 = second from top, ..., SN = bottom level.
 */
export function formatShelfCode(fixtureCode: string, levelFromTop: number): string {
  if (!Number.isInteger(levelFromTop) || levelFromTop < 1) {
    throw new RangeError(`Shelf level must be a positive integer (received ${levelFromTop})`);
  }
  return `${fixtureCode}-S${levelFromTop}`;
}

/**
 * Exact integer-cents currency formatting — never use floating-point math for money.
 */
export function formatCentsUsd(cents: number): string {
  if (!Number.isSafeInteger(cents)) {
    throw new RangeError(`Currency cents must be a safe integer (received ${cents})`);
  }
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100).toLocaleString('en-US');
  const rem = String(abs % 100).padStart(2, '0');
  return `${sign}$${dollars}.${rem}`;
}

/**
 * Converts a quantity from one UOM into base units using an exact positive factor.
 */
export function convertToBaseUnits(qty: number, factorToBase: number): number {
  if (qty < 0 || !Number.isFinite(qty)) {
    throw new RangeError('Quantity must be a non-negative finite number');
  }
  if (factorToBase <= 0 || !Number.isFinite(factorToBase)) {
    throw new RangeError('Conversion factor must be greater than zero');
  }
  return Math.round(qty * factorToBase * 10000) / 10000;
}

/**
 * Whether a role may receive wholesale cost, margin, and valuation fields from the API.
 */
export function canViewValuation(role: UserRole): boolean {
  return role === 'admin' || role === 'manager' || role === 'auditor';
}

export interface CatalogItemRecord {
  sku: string;
  name: string;
  type: string;
  quantity: number;
  locationCode: string;
  unitCostCents: number;
}

export interface CatalogItemDto {
  sku: string;
  name: string;
  type: string;
  quantity: number;
  locationCode: string;
  unitCostCents?: number;
}

/**
 * Server-side field-level RBAC redaction (ADR-006).
 * Strips wholesale cost fields for Associates rather than hiding them in client CSS.
 */
export function toCatalogItemDto(item: CatalogItemRecord, role: UserRole): CatalogItemDto {
  const base: CatalogItemDto = {
    sku: item.sku,
    name: item.name,
    type: item.type,
    quantity: item.quantity,
    locationCode: item.locationCode,
  };
  if (canViewValuation(role)) {
    return { ...base, unitCostCents: item.unitCostCents };
  }
  return base;
}

export const OpaqueQrTokenSchema = z
  .string()
  .regex(/^rk_[a-zA-Z0-9_-]{6,64}$/, 'QR payload must be an opaque random rk_ token');
