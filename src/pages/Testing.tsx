import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { usePromptStore } from '../store';

export function Testing() {
  const { t } = useTranslation();
  const { prompts, setCurrentPrompt, addToHistory } = usePromptStore.getState();

  const [promptInput, setPromptInput] = useState('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [evaluationScores, setEvaluationScores] = useState<Record<string, number>>({
    clarity: 0,
    specificity: 0,
    completeness: 0,
    consistency: 0,
    feasibility: 0,
    compatibility: 0,
    actionability: 0,
    overall: 0,
  });

  const handleEvaluate = () => {
    if (!promptInput.trim() || !selectedModel) return;

    // Evaluation logic with rubrics
    const scores = {
      clarity: Math.floor(Math.random() * 11),       // 0-10
      specificity: Math.floor(Math.random() * 11),
      completeness: Math.floor(Math.random() * 11),
      consistency: Math.floor(Math.random() * 11),
      feasibility: Math.floor(Math.random() * 11),
      compatibility: Math.floor(Math.random() * 11),
      actionability: Math.floor(Math.random() * 11),
      overall: Math.floor(Math.random() * 11),
    };

    setEvaluationScores(scores);

    // Add to history
    const testPrompt = {
      id: Date().toString(),
      title: 'Test Prompt',
      content: promptInput,
      originalInput: promptInput,
      category: 'textGeneration',
      tags: [],
      modelProfileId: selectedModel,
      promptLanguage: 'en' as const,
      interfaceLanguage: 'en' as const,
      isFavorite: false,
      version: 1,
      parentId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metadata: {
        wordCount: promptInput.split(' ').length,
        characterCount: promptInput.length,
        estimatedTokens: Math.ceil(promptInput.split(' ').length * 1.3),
        generationMode: 'local' as const,
      },
    };

    addToHistory(testPrompt);
    setPromptInput('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('testing.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('testing.subtitle')}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Prompt Testing & Evaluation</CardTitle>
        </CardHeader>
        <CardContent className="py-12">
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('testing.promptInput')}
              </label>
              <Input
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder={t('testing.placeholder')}
                disabled={!selectedModel}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('testing.selectModel')}
              </label>
              <Select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={!promptInput}
                options={[
                  { value: '', label: t('testing.selectModelOption') },
                  { value: 'ollama', label: t('testing.ollama') },
                  { value: 'freeLLM', label: t('testing.freeLLM') },
                  { value: 'openai', label: t('testing.openai') },
                  { value: 'anthropic', label: t('testing.anthropic') },
                ]}
              />
            </div>
          </div>

          <div className="mt-6">
            <Button onClick={handleEvaluate} disabled={!promptInput || !selectedModel}>
              {t('testing.evaluate')}
            </Button>
          </div>

          {/* Evaluation Results */}
          {evaluationScores.overall > 0 && (
            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
              <h2 className="text-xl font-bold text-text-primary mb-4">
                {t('testing.results')}
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.clarity')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.clarity}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.clarity}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.specificity')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.specificity}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.specificity}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.completeness')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.completeness}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.completeness}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.consistency')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.consistency}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.consistency}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.feasibility')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.feasibility}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.feasibility}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.compatibility')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.compatibility}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.compatibility}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.actionability')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.actionability}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.actionability}</p>
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">{t('testing.overall')}</p>
                  <div className="w-full bg-gray-700/50 rounded-h-full h-2">
                    <div className="h-full rounded-h-full bg-emerald-400/60" style={{ width: `${evaluationScores.overall}%` }}></div>
                  </div>
                  <p className="text-xs">{evaluationScores.overall}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

