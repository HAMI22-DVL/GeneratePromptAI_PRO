import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useTranslation } from 'react-i18next';
import { useI18nStore } from '../store';

// Mock i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en', changeLanguage: vi.fn() },
  }),
}));

describe('i18n hook', () => {
  it('returns current interface language', () => {
    const { result } = renderHook(() => useI18nStore((state) => ({ lang: state.interfaceLanguage })));
    expect(result.current.lang).toBe('en');
  });
});

describe('translation keys', () => {
  it('has valid en.json structure', () => {
    const en = require('../i18n/locales/en.json');
    expect(en.app.name).toBe('GeneratePromptAI PRO');
    expect(en.navigation.dashboard).toBe('Dashboard');
    expect(en.theme.dark).toBe('Dark');
  });
});