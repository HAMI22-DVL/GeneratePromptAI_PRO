import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSettingsStore } from '../store';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';

export function AppSettings() {
  const { t } = useTranslation();
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('appSettings.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('appSettings.subtitle')}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('appSettings.sections.general')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              value={settings.general.startupBehavior}
              onChange={(e) => updateSettings('general', { startupBehavior: e.target.value as any })}
              options={[
                { value: 'welcome', label: t('appSettings.general.startupBehavior')?.split('·')[0] || 'Welcome Screen' },
                { value: 'dashboard', label: 'Dashboard' },
                { value: 'lastSession', label: 'Last Session' },
              ]}
            />
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-secondary">Auto-save</label>
              <input
                type="checkbox"
                checked={settings.general.autoSave}
                onChange={(e) => updateSettings('general', { autoSave: e.target.checked })}
                className="rounded border border-border bg-transparent w-4 h-4 focus:ring-2 focus:ring-accent-500 cursor-pointer"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('appSettings.sections.theme')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-text-secondary">{t('appSettings.appearance.theme')}</label>
              <Select
                value={settings.appearance.theme}
                onChange={(e) => updateSettings('appearance', { theme: e.target.value as any })}
                options={[
                  { value: 'dark', label: t('theme.dark') },
                  { value: 'light', label: t('theme.light') },
                  { value: 'system', label: t('theme.system') },
                ]}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Local Connection Section */}
      <Card>
        <CardHeader>
          <CardTitle>{t('appSettings.sections.localConnection')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <label className="text-sm text-text-secondary">Local Provider</label>
            <Select
              value={settings.advanced.localProvider || ''}
              onChange={(e) => updateSettings('advanced', { localProvider: e.target.value })}
              options={[
                { value: '', label: t('appSettings.noProvider') },
                { value: 'ollama', label: t('provider.ollama') },
                { value: 'freeLLM', label: t('provider.freeLLM') },
              ]}
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-text-secondary">Base URL</label>
            <Input
              value={settings.advanced.localBaseUrl || 'http://127.0.0.1:37222'}
              onChange={(e) => updateSettings('advanced', { localBaseUrl: e.target.value })}
              placeholder="http://127.0.0.1:37222" />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-text-secondary">Timeout (seconds)</label>
            <Input
              type="number"
              value={settings.advanced.localTimeout || '30'}
              onChange={(e) => updateSettings('advanced', { localTimeout: Number(e.target.value) })}
              min={1} max={300} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
