import React, { useState } from 'react';
import { DEFAULT_PROVIDERS, sendChat } from '../services/tauriAi';
import { useTranslation } from 'react-i18next';
import { usePromptStore, useI18nStore } from '../store';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { Badge } from '../components/ui/Badge';
import { cn } from '../utils/cn';

const refinementOptions = [
  { id: 'moreTechnical', label: 'promptStudio.refinements.moreTechnical' },
  { id: 'moreConcise', label: 'promptStudio.refinements.moreConcise' },
  { id: 'addDetails', label: 'promptStudio.refinements.addDetails' },
  { id: 'improveCode', label: 'promptStudio.refinements.improveCode' },
  { id: 'adaptModel', label: 'promptStudio.refinements.adaptModel' },
  { id: 'translate', label: 'promptStudio.refinements.translate' },
  { id: 'addTests', label: 'promptStudio.refinements.addTests' },
  { id: 'phaseProject', label: 'promptStudio.refinements.phaseProject' },
];

export function PromptStudio() {
  const { t } = useTranslation();
  const { currentPrompt, setCurrentPrompt, addPrompt, addToHistory } = usePromptStore();
  const { modelProfiles } = usePromptStore();
  const { interfaceLanguage , promptLanguage} = useI18nStore();
  const [input, setInput] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [tags, setTags] = useState('');
  const [activeTab, setActiveTab] = useState<'generate' | 'refine'>('generate');

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setIsGenerating(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    let prompt = '';
    try {
      const savedRaw = localStorage.getItem('generatepromptai_providers');
      const savedList = savedRaw ? JSON.parse(savedRaw) : [];
      const active = Array.isArray(savedList) && savedList.length > 0
        ? savedList[0]
        : DEFAULT_PROVIDERS[0];
      prompt = await sendChat({
        baseUrl: active.baseUrl,
        model: selectedModel || active.defaultModel || 'qwen2.5-coder:7b',
        prompt: input,
        apiKey: active.apiKey || undefined,
      });
    } catch {
      prompt = generateLocalPrompt(input, selectedCategory, promptLanguage, selectedModel);
    }
    setGeneratedPrompt(prompt);
    setIsGenerating(false);
  };

  const handleSave = () => {
    if (!generatedPrompt.trim()) return;
    const newPrompt = {
      id: crypto.randomUUID(),
      title: input.slice(0, 50) + (input.length > 50 ? '...' : ''),
      content: generatedPrompt,
      originalInput: input,
      category: selectedCategory,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      modelProfileId: selectedModel || null,
      promptLanguage,
      interfaceLanguage,
      isFavorite: false,
      version: 1,
      parentId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metadata: {
        wordCount: generatedPrompt.split(/\s+/).length,
        characterCount: generatedPrompt.length,
        estimatedTokens: Math.ceil(generatedPrompt.length / 4),
        generationMode: 'local' as const } };
    addPrompt(newPrompt);
    setCurrentPrompt(newPrompt);
    addToHistory(newPrompt);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('promptStudio.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('promptStudio.subtitle')}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('promptStudio.originalInput')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('promptStudio.inputPlaceholder')}
              </label>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={8}
                placeholder={t('promptStudio.inputPlaceholder')}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                placeholder={t('promptStudio.modelProfile')}
                options={modelProfiles.map((m) => ({ value: m.id, label: m.displayName }))}
              />
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                placeholder={t('promptStudio.category')}
                options={[
                  { value: 'textGeneration', label: t('promptEngine.categories.textGeneration') },
                  { value: 'codeGeneration', label: t('promptEngine.categories.codeGeneration') },
                  { value: 'webDevelopment', label: t('promptEngine.categories.webDevelopment') },
                  { value: 'imageGeneration', label: t('promptEngine.categories.imageGeneration') },
                  { value: 'businessPlanning', label: t('promptEngine.categories.businessPlanning') },
                  { value: 'custom', label: t('promptEngine.categories.custom') },
                ]}
              />
              <Select
                value={promptLanguage}
                onChange={(e) => useI18nStore.getState().setPromptLanguage(e.target.value as 'en' | 'fr' | 'ar')}
                placeholder={t('promptStudio.promptLanguage')}
                options={[
                  { value: 'en', label: 'English' },
                  { value: 'fr', label: 'Français' },
                  { value: 'ar', label: 'العربية' },
                ]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">{t('promptStudio.tags')}</label>
              <Textarea
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                rows={2}
                placeholder="tag1, tag2, tag3"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleGenerate} disabled={isGenerating || !input.trim()} loading={isGenerating} className="flex-1">
                {t('promptStudio.generate')}
              </Button>
              <Button variant="secondary" onClick={() => setActiveTab('refine')} disabled={!generatedPrompt}>
                {t('promptStudio.enhance')}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('promptStudio.generatedPrompt')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {generatedPrompt ? (
              <>
                <div className="relative">
                  <Textarea
                    value={generatedPrompt}
                    onChange={(e) => setGeneratedPrompt(e.target.value)}
                    rows={15}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <div className="absolute top-3 right-3 flex gap-1">
                    <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(generatedPrompt)} aria-label={t('promptStudio.actions.copy')}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h10a2 2 0 012 2v1m-6 2v2m0 0H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2m-6-2H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2" /></svg>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleSave} aria-label={t('promptStudio.actions.save')}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {refinementOptions.map((opt) => (
                    <Button
                      key={opt.id}
                      variant="ghost"
                      size="sm"
                      onClick={() => refinePrompt(opt.id)}
                      disabled={isGenerating}
                    >
                      {t(opt.label)}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-text-muted">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-lg">{t('common.noData') || 'Generated prompt will appear here'}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function generateLocalPrompt(input: string, category: string, language: string, modelProfile: string): string {
  const langNames = { en: 'English', fr: 'French', ar: 'Arabic' };
  const langName = langNames[language as keyof typeof langNames] || 'English';

  const templates: Record<string, string> = {
    textGeneration: `Role: Expert ${category} Specialist
Language: ${langName}

Objective: ${input}

Requirements:
- Clear, concise, and actionable instructions
- Structured output format
- Context-aware responses
- Professional tone

Constraints:
- No hallucination or fabricated information
- Acknowledge uncertainty when appropriate
- Follow specified output format exactly

Output Format: Provide response in ${langName} with clear sections.`,
    codeGeneration: `Role: Senior Software Engineer
Language: ${langName}

Task: ${input}

Requirements:
- Clean, maintainable, well-documented code
- Follow best practices and design patterns
- Include error handling and validation
- Provide tests where applicable
- Explain architectural decisions

Constraints:
- No deprecated APIs or patterns
- Secure coding practices
- Performance considerations
- Cross-platform compatibility where relevant

Output: Complete, production-ready code with explanations.`,
    webDevelopment: `Role: Full-Stack Web Developer
Language: ${langName}

Project: ${input}

Requirements:
- Modern framework (React/Vue/Svelte) with TypeScript
- Responsive, accessible UI (WCAG 2.1 AA)
- State management solution
- API integration layer
- Testing strategy (unit, integration, e2e)
- CI/CD pipeline configuration

Constraints:
- Mobile-first responsive design
- SEO optimization
- Performance budgets
- Security headers and CSP
- Progressive enhancement

Output: Project structure, key components, and deployment guide.`,
    imageGeneration: `Role: Professional Prompt Engineer for Visual Generation
Language: ${langName}

Subject: ${input}

Visual Attributes:
- Subject: Detailed description
- Composition: Rule of thirds, leading lines, framing
- Lighting: Natural, studio, dramatic, golden hour
- Color Palette: Harmonious, mood-appropriate
- Style: Photorealistic, artistic, illustration, 3D render
- Camera: Angle, lens, depth of field
- Environment: Background, atmosphere, context
- Technical: Aspect ratio, resolution, quality settings

Negative Prompt: (where supported) Low quality, blurry, distorted, artifacts, watermark, text, signature

Output: Optimized prompt for target model (Midjourney, DALL-E, Stable Diffusion, etc.).`,
    businessPlanning: `Role: Senior Business Strategist & Consultant
Language: ${langName}

Business Concept: ${input}

Framework:
1. Executive Summary
2. Problem & Solution
3. Target Market & Customer Segments
4. Value Proposition & Differentiation
5. Business Model & Revenue Streams
6. Go-to-Market Strategy
7. Financial Projections (3-5 years)
8. Risk Analysis & Mitigation
9. Implementation Roadmap
10. Success Metrics & KPIs

Requirements:
- Data-driven assumptions
- Competitive analysis
- Scalability considerations
- Regulatory compliance
- Investor-ready presentation

Output: Comprehensive business plan document.`,
    custom: `Role: Expert Assistant
Language: ${langName}

Task: ${input}

Please provide a comprehensive, well-structured response that addresses all aspects of the request.` };

  return templates[category] || templates.custom;
}

function refinePrompt(type: string) {
  // Placeholder for refinement logic
  console.log('Refine:', type);
}

