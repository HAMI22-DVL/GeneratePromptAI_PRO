import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';
import { Link } from 'react-router-dom';

interface RecentPrompt {
  id: string;
  title: string;
  category: string;
  language: string;
  updatedAt: string;
  isFavorite: boolean;
}

const mockPrompts: RecentPrompt[] = [];

export function RecentPrompts() {
  const { t } = useTranslation();

  if (mockPrompts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.recentPrompts')}</CardTitle>
        </CardHeader>
        <CardContent className="py-8 text-center">
          <div className="w-16 h-16 rounded-full bg-charcoal-800 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-text-secondary">{t('common.noData') || 'No recent prompts yet'}</p>
          <p className="text-sm text-text-muted mt-1">Create your first prompt to get started</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('dashboard.recentPrompts')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockPrompts.map((prompt) => (
            <Link key={prompt.id} to={`/history/${prompt.id}`} className="block">
              <div className={cn('p-3 rounded-lg hover:bg-charcoal-800 transition-fast')}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-medium text-text-primary leading-snug break-words">{prompt.title}</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-text-muted">
                      <Badge variant="neutral" className="text-xs">{prompt.category}</Badge>
                      <Badge variant="neutral" className="text-xs">{prompt.language.toUpperCase()}</Badge>
                      <span>{new Date(prompt.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {prompt.isFavorite && (
                    <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
