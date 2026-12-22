import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { PromptCategories } from '../components/prompt/PromptCategories';
import { RecentPrompts } from '../components/prompt/RecentPrompts';
import { LucideIcon } from 'lucide-react';

const quickActions = [
  { id: 'create', label: 'dashboard.createNewPrompt', icon: 'Plus', path: '/prompt-studio', color: 'accent' },
  { id: 'browse', label: 'dashboard.browseTemplates', icon: 'Library', path: '/templates', color: 'emerald' },
  { id: 'history', label: 'dashboard.viewHistory', icon: 'History', path: '/history', color: 'violet' },
  { id: 'providers', label: 'dashboard.configureProviders', icon: 'Key', path: '/providers', color: 'orange' },
];

export function Dashboard() {
  const { t } = useTranslation();

  const stats = [
    { label: 'dashboard.stats.totalPrompts', value: '0', icon: 'FileText', color: 'accent' },
    { label: 'dashboard.stats.totalTemplates', value: '0', icon: 'Library', color: 'emerald' },
    { label: 'dashboard.stats.totalGenerations', value: '0', icon: 'Sparkles', color: 'violet' },
    { label: 'dashboard.stats.favoritesCount', value: '0', icon: 'Heart', color: 'rose' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('dashboard.welcome')}</h1>
          <p className="mt-1 text-text-secondary">{t('dashboard.subtitle')}</p>
        </div>
        <Link to="/prompt-studio">
          <Button leftIcon={<Plus className="w-4 h-4" />}>
            {t('dashboard.createNewPrompt')}
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={t(stat.label)} value={stat.value} icon={stat.icon} color={(stat.color) as "accent" | "emerald" | "violet" | "rose" | "orange" | "amber" | "pink" | "cyan"} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('dashboard.quickActions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {quickActions.map((action) => (
                  <Link key={action.id} to={action.path}>
                    <Button
                      variant="secondary"
                      className={cn(
                        'w-full h-24 flex-col gap-3 justify-center',
                        'hover:border-accent-500/50 hover:shadow-lg'
                      )}
                    >
                      <div
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center',
                          `bg-${action.color}-500/20 text-${action.color}-400`
                        )}
                      >
                        <span className="text-2xl">+</span>
                      </div>
                      <span className="font-medium">{t(action.label)}</span>
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <RecentPrompts />
        </div>

        <div className="space-y-6">
          <PromptCategories />
        </div>
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}
