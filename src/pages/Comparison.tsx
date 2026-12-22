import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function Comparison() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('comparison.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('comparison.subtitle')}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Prompt Comparison</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center text-text-muted">
          <p>Select two or more prompts to compare their differences.</p>
        </CardContent>
      </Card>
    </div>
  );
}