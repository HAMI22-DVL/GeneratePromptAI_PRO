import React from 'react';
import { useTranslation } from 'react-i18next';
import { useI18nStore } from '../../store';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Dropdown, DropdownItem } from '../ui/Dropdown';

const languages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const { interfaceLanguage, setInterfaceLanguage } = useI18nStore();
  const [isOpen, setIsOpen] = React.useState(false);
  const isRTL = i18n.language === 'ar';

  const currentLang = languages.find((l) => l.code === interfaceLanguage) || languages[0];

  const handleSelect = (code: string) => {
    setInterfaceLanguage(code as 'en' | 'fr' | 'ar');
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-1.5 px-3 py-1.5"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label="Select interface language"
        >
          <span className="text-lg">{currentLang.flag}</span>
          <span className="hidden sm:inline-block font-medium">{currentLang.nativeName}</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      }
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      position={isRTL ? 'bottom-end' : 'bottom-start'}
      items={languages.map((lang) => ({
        label: (
          <div className="flex items-center gap-2">
            <span className="text-lg">{lang.flag}</span>
            <span>{lang.nativeName}</span>
            {lang.code === interfaceLanguage && (
              <svg className="w-4 h-4 text-accent-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        ),
        onClick: () => handleSelect(lang.code),
        isActive: lang.code === interfaceLanguage,
      }))}
    />
  );
}