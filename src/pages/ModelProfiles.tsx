import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/layout/PageHeader';

export function ModelProfiles() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('modelProfiles.title')}
        subtitle={t('modelProfiles.subtitle')}
        action={<Button leftIcon={<PlusIcon />}>{t('modelProfiles.addProfile')}</Button>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Configured Model Profiles</CardTitle>
        </CardHeader>
        <CardContent className="py-12 text-center text-text-muted">
          <p>No model profiles configured yet. Click "Add Profile" to set up your first AI model target.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
}