import type { Criterion, MetricBand } from './data';
export const MAX_INPUT: number;
export function clampNumber(value: unknown, min?: number, max?: number): number;
export function clampPercent(value: unknown): number;
export function clampText(value: unknown, max?: number): string;
export function sanitizeWeights(weights: unknown, criteria: Criterion[]): Record<string, number>;
export function normalizeWeights(weights: unknown, criteria: Criterion[]): Record<string, number>;
export function sanitizeResults<T extends { metrics: MetricBand[]; passCount: number; warnCount: number; failCount: number; composite: number; ranAt: string | null }>(results: unknown, defaults: MetricBand[]): T;
