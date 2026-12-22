import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useThemeStore } from '../store';

// Reset store before each test
describe('theme store', () => {
  beforeEach(() => {
    useThemeStore.setState({ theme: 'dark' });
  });

  it('initializes with dark theme', () => {
    const { result } = renderHook(() => useThemeStore((state) => state.theme));
    expect(result.current).toBe('dark');
  });

  it('sets theme correctly', () => {
    const { result } = renderHook(() => useThemeStore.getState());
    result.current.setTheme('light');
    expect(useThemeStore.getState().theme).toBe('light');
  });

  it('cycles through themes', () => {
    useThemeStore.setState({ theme: 'dark' });
    useThemeStore.getState().setTheme('light');
    expect(useThemeStore.getState().theme).toBe('light');
    useThemeStore.getState().setTheme('system');
    expect(useThemeStore.getState().theme).toBe('system');
  });
});