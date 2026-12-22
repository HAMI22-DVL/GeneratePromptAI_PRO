import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';
import { useUIStore } from '../../store';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Header() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const isRTL = i18n.language === 'ar';

  return (
    <header
      className={cn(
        'fixed top-0 z-30 flex h-16 items-center gap-4 px-6 bg-charcoal-900/80 backdrop-blur-lg border-b border-border transition-all duration-300',
        sidebarCollapsed ? 'ml-16' : 'ml-64',
        isRTL ? (sidebarCollapsed ? 'mr-16' : 'mr-64') : ''
      )}
      role="banner"
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        aria-label={t('common.menu')}
        className="lg:hidden"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </Button>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        <ThemeSwitcher />
        <LanguageSwitcher />
      </div>
    </header>
  );
}