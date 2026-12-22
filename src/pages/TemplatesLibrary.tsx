import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/layout/PageHeader';

export function TemplatesLibrary() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('templatesLibrary.title')}
        subtitle={t('templatesLibrary.subtitle')}
        action={<Button leftIcon={<PlusIcon />}>{t('templatesLibrary.createTemplate')}</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Prompt Templates</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center text-text-muted">
          <p>No templates created yet. Browse default templates or create your own custom prompt templates.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
}