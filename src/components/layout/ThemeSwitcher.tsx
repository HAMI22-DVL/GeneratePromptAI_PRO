import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';

const themes = [
  { value: 'dark', label: 'theme.dark', icon: '🌙' },
  { value: 'light', label: 'theme.light', icon: '☀️' },
  { value: 'system', label: 'theme.system', icon: '💻' },
];

export function ThemeSwitcher() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const currentTheme = themes.find((th) => th.value === theme) || themes[0];

  const handleSelect = (value: 'dark' | 'light' | 'system') => {
    setTheme(value);
    setIsOpen(false);
  };

  return (
    <Dropdown
      trigger={
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={t('theme.toggleTheme')}
        >
          <span className="text-lg">{currentTheme.icon}</span>
        </Button>
      }
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      position="bottom-end"
      items={themes.map((th) => ({
        label: (
          <div className="flex items-center gap-2">
            <span className="text-lg">{th.icon}</span>
            <span>{t(th.label)}</span>
            {th.value === theme && (
              <svg className="w-4 h-4 text-accent-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        ),
        onClick: () => handleSelect(th.value as 'dark' | 'light' | 'system'),
        isActive: th.value === theme,
      }))}
    />
  );
}