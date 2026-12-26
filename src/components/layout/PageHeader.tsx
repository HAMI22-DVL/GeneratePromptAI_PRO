import React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <div
      className={cn(
        'w-full min-w-0 flex items-start justify-between gap-4 overflow-visible',
        className
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="min-w-0 flex-1 text-right overflow-visible [unicode-bidi:isolate]">
        <h1 className="text-3xl sm:text-2xl font-bold text-text-primary break-words overflow-visible">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-text-secondary break-words overflow-visible">
            {subtitle}
          </p>
        )}
      </div>
      {action && (
        <div className="flex-shrink-0 sm:ml-4 mt-2 sm:mt-0">
          {action}
        </div>
      )}
    </div>
  );
}
