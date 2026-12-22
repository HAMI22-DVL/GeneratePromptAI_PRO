import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function ExportCenter() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('exportCenter.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('exportCenter.subtitle')}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Export Formats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="secondary" className="w-full justify-start" leftIcon={<TxtIcon />}>
              Plain Text (.txt)
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<MdIcon />}>
              Markdown (.md)
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<JsonIcon />}>
              JSON (.json)
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<HtmlIcon />}>
              HTML (.html)
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<PdfIcon />}>
              PDF (.pdf)
            </Button>
            <Button variant="secondary" className="w-full justify-start" leftIcon={<ClipboardIcon />}>
              Copy to Clipboard
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Export Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-text-muted">
            <p>No prompts selected for export.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function TxtIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6m4 6v-6m1 12a9 9 0 100-18 9 9 0 000 18z" /></svg>;
}
function MdIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6m4 6v-6m1 12a9 9 0 100-18 9 9 0 000 18z" /></svg>;
}
function JsonIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth={2} fill="none" /><circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth={2} fill="none" /><path d="M15.5 8.5a2 2 0 11-4 0 2 2 0 014 0" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>;
}
function HtmlIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20h9a2 2 0 002-1V6a2 2 0 00-2-2H5a2 2 0 00-2 2v13a2 2 0 002 2h9zM9 14l2 2 4-4" /></svg>;
}
function PdfIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8h8V7H8z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /></svg>;
}
function ClipboardIcon() {
  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h10a2 2 0 012 2v1" /></svg>;
}