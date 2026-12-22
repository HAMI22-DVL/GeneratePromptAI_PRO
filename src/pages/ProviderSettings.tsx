import React, { useEffect, useState } from 'react';
import { checkBackend } from '../services/tauriAi';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export interface ProviderConfig {
  id: string;
  name: string;
  type: 'openai-compatible' | 'ollama';
  baseUrl: string;
  apiKey: string;
  model: string;
  enabled: boolean;
}

const STORAGE_KEY = 'generatepromptai_providers';

export function ProviderSettings() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [providers, setProviders] = useState<ProviderConfig[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [testStatus, setTestStatus] = useState<Record<string, { ok: boolean; msg: string }>>({});

  const [name, setName] = useState('FreeLLMAPI');
  const [type, setType] = useState<'openai-compatible' | 'ollama'>('openai-compatible');
  const [baseUrl, setBaseUrl] = useState('http://127.0.0.1:31415');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('auto');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setProviders(parsed);
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const persist = (next: ProviderConfig[]) => {
    setProviders(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const applyPreset = (preset: 'freellmapi' | 'ollama') => {
    if (preset === 'freellmapi') {
      setName('FreeLLMAPI');
      setType('openai-compatible');
      setBaseUrl('http://127.0.0.1:31415');
      setModel('auto');
    } else {
      setName('Ollama Local');
      setType('ollama');
      setBaseUrl('http://127.0.0.1:37222');
      setApiKey('');
      setModel('llama3:latest');
    }
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedUrl = baseUrl.trim().replace(/\/+$/, '');
    if (!name.trim() || !cleanedUrl || !model.trim()) return;

    const item: ProviderConfig = {
      id: `${Date.now()}`,
      name: name.trim(),
      type,
      baseUrl: cleanedUrl,
      apiKey: apiKey.trim(),
      model: model.trim(),
      enabled: true,
    };
    persist([item, ...providers]);
    setApiKey('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    persist(providers.filter((p) => p.id !== id));
  };

  const handleTest = async (p: ProviderConfig) => {
    setTestStatus((prev) => ({ ...prev, [p.id]: { ok: true, msg: 'Testing...' } }));
    try {
      const ok = await checkBackend(p.baseUrl);
      setTestStatus((prev) => ({
        ...prev,
        [p.id]: { ok, msg: ok ? 'Connected (Tauri reqwest)' : 'Unreachable' },
      }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Connection failed';
      setTestStatus((prev) => ({ ...prev, [p.id]: { ok: false, msg } }));
    }
  };

  return (
    <div className="space-y-6 w-full" dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl sm:text-2xl font-bold text-text-primary text-right break-words overflow-visible">{t('providerSettings.title')}</h1>
          <p className="mt-1 text-text-secondary text-right break-words overflow-visible">{t('providerSettings.subtitle')}</p>
        </div>
        <div className="flex-shrink-0 sm:ml-4 mt-2 sm:mt-0">
          <Button leftIcon={<PlusIcon className="w-4 h-4" />} onClick={() => setShowForm((v) => !v)}>
            {t('providerSettings.addProvider')}
          </Button>
        </div>
      </header>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{t('providerSettings.addProvider')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              <Button type="button" onClick={() => applyPreset('freellmapi')}>
                FreeLLMAPI (31415)
              </Button>
              <Button type="button" onClick={() => applyPreset('ollama')}>
                Ollama (37222)
              </Button>
            </div>

            <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="text-sm text-text-secondary">Name</span>
                <input
                  className="w-full rounded-lg bg-surface-elevated border border-border px-3 py-2 text-text-primary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              <label className="space-y-1">
                <span className="text-sm text-text-secondary">Type</span>
                <select
                  className="w-full rounded-lg bg-surface-elevated border border-border px-3 py-2 text-text-primary"
                  value={type}
                  onChange={(e) => setType(e.target.value as 'openai-compatible' | 'ollama')}
                >
                  <option value="openai-compatible">OpenAI-compatible / FreeLLMAPI</option>
                  <option value="ollama">Ollama</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-sm text-text-secondary">Base URL</span>
                <input
                  dir="ltr"
                  className="w-full rounded-lg bg-surface-elevated border border-border px-3 py-2 text-text-primary"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="http://127.0.0.1:31415"
                  required
                />
              </label>

              <label className="space-y-1">
                <span className="text-sm text-text-secondary">Model</span>
                <input
                  dir="ltr"
                  className="w-full rounded-lg bg-surface-elevated border border-border px-3 py-2 text-text-primary"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="auto"
                  required
                />
              </label>

              <label className="space-y-1 md:col-span-2">
                <span className="text-sm text-text-secondary">API Key (optional for Ollama)</span>
                <input
                  dir="ltr"
                  type="password"
                  className="w-full rounded-lg bg-surface-elevated border border-border px-3 py-2 text-text-primary"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="FREELLMAPI_API_KEY"
                />
              </label>

              <div className="md:col-span-2 flex gap-3 justify-end">
                <Button type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save Provider</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-start">Configured Providers ({providers.length})</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {providers.length === 0 ? (
            <div dir="ltr" className="py-10 text-center text-text-muted">
              <p>No AI providers configured. Click &quot;{t('providerSettings.addProvider')}&quot; to add FreeLLMAPI or Ollama.</p>
            </div>
          ) : (
            providers.map((p) => (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-border p-4"
              >
                <div dir="ltr" className="text-start space-y-0.5">
                  <div className="font-semibold text-text-primary">{p.name}</div>
                  <div className="text-xs text-text-secondary">
                    {p.type} · {p.baseUrl} · {p.model}
                  </div>
                  {testStatus[p.id] && (
                    <div className={`text-xs ${testStatus[p.id].ok ? 'text-green-400' : 'text-red-400'}`}>
                      {testStatus[p.id].msg}
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button type="button" onClick={() => handleTest(p)}>
                    Test
                  </Button>
                  <Button type="button" onClick={() => handleDelete(p.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}


