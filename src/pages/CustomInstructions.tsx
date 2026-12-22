import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function CustomInstructions() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('customInstructions.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('customInstructions.subtitle')}</p>
        </div>
        <Button leftIcon={<PlusIcon />}>{t('customInstructions.addComponent')}</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Custom Instructions & Components</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center text-text-muted">
          <p>Create reusable prompt components that you can apply across multiple prompts.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
}