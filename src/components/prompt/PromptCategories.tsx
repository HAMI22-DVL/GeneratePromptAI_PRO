import React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { promptCategories } from '../../store';
import { Badge } from '../ui/Badge';

export function PromptCategories() {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('templatesLibrary.categories.all')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {promptCategories.map((category) => (
            <button
              key={category.id}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left',
                'text-text-secondary hover:text-text-primary hover:bg-charcoal-800',
                'transition-fast'
              )}
            >
              <div
                className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                  `bg-${category.color}-500/20 text-${category.color}-400`
                )}
              >
                <span className="text-lg">📁</span>
              </div>
              <span className="font-medium leading-snug break-words">{t(category.label)}</span>
              <Badge variant="neutral" className="ml-auto text-xs">
                0
              </Badge>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
