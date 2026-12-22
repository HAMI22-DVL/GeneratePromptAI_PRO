import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/layout/PageHeader';

export function Comparison() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('comparison.title')}
        subtitle={t('comparison.subtitle')}
      />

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