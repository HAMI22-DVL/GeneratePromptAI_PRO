import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';

const sections = [
  { id: 'role', label: 'advancedBuilder.sections.role', placeholder: 'You are an expert...' },
  { id: 'mission', label: 'advancedBuilder.sections.mission', placeholder: 'Your mission is to...' },
  { id: 'background', label: 'advancedBuilder.sections.background', placeholder: 'Context and background information...' },
  { id: 'objective', label: 'advancedBuilder.sections.objective', placeholder: 'The specific objective...' },
  { id: 'inputs', label: 'advancedBuilder.sections.inputs', placeholder: 'Inputs and parameters...' },
  { id: 'constraints', label: 'advancedBuilder.sections.constraints', placeholder: 'Constraints and limitations...' },
  { id: 'workflow', label: 'advancedBuilder.sections.workflow', placeholder: 'Step-by-step workflow...' },
  { id: 'tools', label: 'advancedBuilder.sections.tools', placeholder: 'Available tools and capabilities...' },
  { id: 'outputSchema', label: 'advancedBuilder.sections.outputSchema', placeholder: 'Expected output structure...' },
  { id: 'examples', label: 'advancedBuilder.sections.examples', placeholder: 'Examples and few-shot samples...' },
  { id: 'validation', label: 'advancedBuilder.sections.validation', placeholder: 'Validation requirements...' },
  { id: 'acceptance', label: 'advancedBuilder.sections.acceptance', placeholder: 'Acceptance criteria...' },
];

export function AdvancedBuilder() {
  const { t } = useTranslation();
  const [sectionValues, setSectionValues] = React.useState<Record<string, string>>({});

  const handleChange = (id: string, value: string) => {
    setSectionValues((prev) => ({ ...prev, [id]: value }));
  };

  const buildPrompt = () => {
    const parts = sections
      .filter((s) => sectionValues[s.id]?.trim())
      .map((s) => `${t(s.label)}:\n${sectionValues[s.id]}`)
      .join('\n\n---\n\n');
    navigator.clipboard.writeText(parts);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('advancedBuilder.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('advancedBuilder.subtitle')}</p>
        </div>
        <Button onClick={buildPrompt} leftIcon={<CopyIcon />}>
          {t('advancedBuilder.generate')}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {sections.map((section) => (
            <Card key={section.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{t(section.label)}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <Textarea
                  value={sectionValues[section.id] || ''}
                  onChange={(e) => handleChange(section.id, e.target.value)}
                  placeholder={t(section.placeholder)}
                  rows={4}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('advancedBuilder.preview')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-charcoal-900 border border-border rounded-lg p-4 overflow-y-auto font-mono text-sm text-text-secondary whitespace-pre-wrap">
                {sections
                  .filter((s) => sectionValues[s.id]?.trim())
                  .map((s) => `${t(s.label)}:\n${sectionValues[s.id]}`)
                  .join('\n\n---\n\n') || t('common.noData') || 'Fill sections to see preview'}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="secondary" className="w-full justify-start" leftIcon={<PlusIcon />}>
                {t('advancedBuilder.addSection')}
              </Button>
              <Button variant="ghost" className="w-full justify-start" leftIcon={<ArrowUpDownIcon />}>
                {t('advancedBuilder.reorderSections')}
              </Button>
              <Button variant="ghost" className="w-full justify-start text-red-400" leftIcon={<TrashIcon />}>
                {t('advancedBuilder.removeSection')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CopyIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h10a2 2 0 012 2v1m-6 2v2m0 0H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2m-6-2H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2" /></svg>;
}

function PlusIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
}

function ArrowUpDownIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12h18M3 6h18M3 18h18" /></svg>;
}

function TrashIcon({ className }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
}