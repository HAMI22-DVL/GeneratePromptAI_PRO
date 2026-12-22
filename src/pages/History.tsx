import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/layout/PageHeader';

export function History() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('history.title')}
        subtitle={t('history.subtitle')}
      />

      <Card>
        <CardHeader>
          <CardTitle>Prompt History</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center text-text-muted">
          <p>No history yet. Generated prompts will appear here as you create them.</p>
        </CardContent>
      </Card>
    </div>
  );
}