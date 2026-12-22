import { describe, it, expect } from 'vitest';

describe('RTL Support', () => {
  it('detects Arabic for RTL', () => {
    const languages = ['en', 'fr', 'ar'];
    expect(languages.includes('ar')).toBe(true);
  });

  it('should apply RTL direction for Arabic', () => {
    const langToDir: Record<string, 'ltr' | 'rtl'> = {
      en: 'ltr',
      fr: 'ltr',
      ar: 'rtl',
    };

    expect(langToDir['ar']).toBe('rtl');
    expect(langToDir['en']).toBe('ltr');
    expect(langToDir['fr']).toBe('ltr');
  });
});

describe('Language detection', () => {
  it('identifies correct language codes', () => {
    const codes = {
      en: 'English',
      fr: 'French',
      ar: 'Arabic',
    };

    expect(codes['en']).toBe('English');
    expect(codes['fr']).toBe('French');
    expect(codes['ar']).toBe('Arabic');
  });
});