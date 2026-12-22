import { describe, it, expect } from 'vitest';
import { cn } from './cn';

describe('cn - Class Name Utility', () => {
  it('combines multiple class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional classes', () => {
    expect(cn('foo', { bar: true }, { baz: false })).toBe('foo bar');
  });

  it('handles arrays of classes', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar');
  });

  it('handles empty inputs', () => {
    expect(cn()).toBe('');
    expect(cn('')).toBe('');
    expect(cn(null)).toBe('');
    expect(cn(undefined)).toBe('');
  });

  it('handles nested arrays and objects', () => {
    expect(cn(['foo', { bar: true }, ['baz']])).toBe('foo bar baz');
  });

  it('merges conflicting classes using tailwind-merge', () => {
    expect(cn('bg-red-500', 'bg-blue-500')).toBe('bg-blue-500');
    expect(cn('p-4', 'p-8')).toBe('p-8');
  });
});