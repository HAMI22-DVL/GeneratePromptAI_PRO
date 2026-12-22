import React, { useState, useCallback, useEffect } from 'react';
import { DEFAULT_PROVIDERS, sendChat, checkBackend, type ProviderTarget } from '../services/tauriAi';
import { useTranslation } from 'react-i18next';
import { usePromptStore, useI18nStore, useUIStore } from '../store';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { Badge } from '../components/ui/Badge';
import { Dropdown } from '../components/ui/Dropdown';
import { cn } from '../utils/cn';
import { useHotkeys } from '../hooks/useHotkeys';

interface RefinementAction {
  id: string;
  label: string;
  description: string;
  systemPrompt: (input: string, language: string, category: string) => string;
}

const refinementActions: RefinementAction[] = [
  {
    id: 'moreTechnical',
    label: 'promptStudio.refinements.moreTechnical',
    description: 'promptStudio.refinements.moreTechnicalDesc',
    systemPrompt: (input, language, category) => `You are an expert prompt engineer. Rewrite the following prompt to be more technically precise, detailed, and implementation-ready.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Add specific technical details, APIs, protocols, and implementation considerations
- Include error handling, validation, and edge case requirements
- Specify data structures, interfaces, and type signatures where applicable
- Maintain the original intent while increasing technical depth
- Output in ${language} with clear sections`,
  },
  {
    id: 'moreConcise',
    label: 'promptStudio.refinements.moreConcise',
    description: 'promptStudio.refinements.moreConciseDesc',
    systemPrompt: (input, language, category) => `You are an expert prompt engineer. Rewrite the following prompt to be more concise and focused while preserving all essential requirements.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Remove redundancy and verbosity
- Keep only actionable, specific instructions
- Use bullet points and structured format
- Maintain completeness for the stated objective
- Output in ${language} with clear sections`,
  },
  {
    id: 'addDetails',
    label: 'promptStudio.refinements.addDetails',
    description: 'promptStudio.refinements.addDetailsDesc',
    systemPrompt: (input, language, category) => `You are an expert prompt engineer. Enhance the following prompt with comprehensive implementation details, context, and background information.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Add relevant context, background, and assumptions
- Include step-by-step implementation guidance
- Specify dependencies, prerequisites, and environment setup
- Add acceptance criteria and validation steps
- Output in ${language} with clear sections`,
  },
  {
    id: 'improveCode',
    label: 'promptStudio.refinements.improveCode',
    description: 'promptStudio.refinements.improveCodeDesc',
    systemPrompt: (input, language, category) => `You are a senior software architect. Rewrite the following prompt to generate production-ready, well-architected code.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Enforce clean architecture, SOLID principles, and design patterns
- Include comprehensive error handling, logging, and monitoring hooks
- Add unit/integration test specifications and examples
- Specify type safety, linting, and formatting standards
- Include documentation and API contract requirements
- Output in ${language} with clear sections`,
  },
  {
    id: 'adaptModel',
    label: 'promptStudio.refinements.adaptModel',
    description: 'promptStudio.refinements.adaptModelDesc',
    systemPrompt: (input, language, category) => `You are an expert prompt engineer. Adapt the following prompt for optimal performance with a different target model.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Adjust prompt structure for the target model's strengths
- Modify token usage, context window considerations
- Adapt formatting, few-shot examples, and instruction style
- Preserve original intent while optimizing for new model
- Output in ${language} with clear sections`,
  },
  {
    id: 'translate',
    label: 'promptStudio.refinements.translate',
    description: 'promptStudio.refinements.translateDesc',
    systemPrompt: (input, language, category) => `You are a professional technical translator. Translate the following prompt to ${language} while preserving all technical meaning and nuance.

Original prompt: ${input}

Source language: ${language}
Category: ${category}

Requirements:
- Accurate technical terminology in target language
- Maintain formatting, structure, and intent
- Adapt cultural/contextual references appropriately
- Keep code snippets and technical identifiers unchanged
- Output ONLY the translated prompt in ${language}`,
  },
  {
    id: 'addTests',
    label: 'promptStudio.refinements.addTests',
    description: 'promptStudio.refinements.addTestsDesc',
    systemPrompt: (input, language, category) => `You are a senior QA engineer. Enhance the following prompt to include comprehensive testing requirements and acceptance criteria.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Add unit test specifications with examples
- Include integration test scenarios
- Specify edge cases, boundary conditions, and error paths
- Add performance benchmarks and load test criteria
- Define acceptance criteria and definition of done
- Output in ${language} with clear sections`,
  },
  {
    id: 'phaseProject',
    label: 'promptStudio.refinements.phaseProject',
    description: 'promptStudio.refinements.phaseProjectDesc',
    systemPrompt: (input, language, category) => `You are a senior project manager and architect. Transform the following prompt into a phased project specification with milestones.

Original prompt: ${input}

Language: ${language}
Category: ${category}

Requirements:
- Break down into logical phases with deliverables
- Define dependencies, timelines, and resource estimates
- Include risk assessment and mitigation strategies
- Specify success criteria and KPIs for each phase
- Add technical architecture decisions and trade-offs
- Output in ${language} with clear sections`,
  },
];

const DRAFT_STORAGE_KEY = 'generatepromptai_promptstudio_draft';

interface DraftState {
  input: string;
  generatedPrompt: string;
  selectedModel: string;
  selectedCategory: string;
  tags: string;
  promptLanguage: string;
  updatedAt: string;
}

interface ExportDropdownProps {
  onExport: (format: 'txt' | 'md' | 'json') => void;
  t: (key: string) => string;
}

function ExportDropdown({ onExport, t }: ExportDropdownProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Dropdown
      trigger={<Button variant="ghost" onClick={() => setIsOpen(!isOpen)}>{t('common.more')}</Button>}
      items={[
        { label: t('promptStudio.export.txt'), onClick: () => { onExport('txt'); setIsOpen(false); } },
        { label: t('promptStudio.export.md'), onClick: () => { onExport('md'); setIsOpen(false); } },
        { label: t('promptStudio.export.json'), onClick: () => { onExport('json'); setIsOpen(false); } },
      ]}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      position="bottom-end"
    />
  );
}

export function PromptStudio() {
  const { t, i18n } = useTranslation();
  const { currentPrompt, setCurrentPrompt, addPrompt, addToHistory } = usePromptStore();
  const { modelProfiles } = usePromptStore();
  const { interfaceLanguage, promptLanguage } = useI18nStore();
  const { setLocalConnection, setLocalBaseUrl, localConnection } = usePromptStore();
  const [input, setInput] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [tags, setTags] = useState('');
  const [activeTab, setActiveTab] = useState<'generate' | 'refine'>('generate');
  const [refinementError, setRefinementError] = useState<string | null>(null);
  const [refinementHistory, setRefinementHistory] = useState<string[]>([]);
  const [providerStatus, setProviderStatus] = useState<Record<string, boolean>>({});

  const isRTL = i18n.language === 'ar';

  // Load draft on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const draft: DraftState = JSON.parse(saved);
        // Only restore if recent (within 24 hours)
        const age = Date.now() - new Date(draft.updatedAt).getTime();
        if (age < 24 * 60 * 60 * 1000) {
          setInput(draft.input || '');
          setGeneratedPrompt(draft.generatedPrompt || '');
          setSelectedModel(draft.selectedModel || '');
          setSelectedCategory(draft.selectedCategory || '');
          setTags(draft.tags || '');
          if (draft.promptLanguage) {
            useI18nStore.getState().setPromptLanguage(draft.promptLanguage as 'en' | 'fr' | 'ar');
          }
        }
      }
    } catch {
      // Ignore corrupted draft
    }
  }, []);

  // Auto-save draft
  useEffect(() => {
    const draft: DraftState = {
      input,
      generatedPrompt,
      selectedModel,
      selectedCategory,
      tags,
      promptLanguage,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  }, [input, generatedPrompt, selectedModel, selectedCategory, tags, promptLanguage]);

  // Check provider health on mount
  useEffect(() => {
    const checkProviders = async () => {
      const status: Record<string, boolean> = {};
      for (const provider of DEFAULT_PROVIDERS) {
        try {
          status[provider.id] = await checkBackend(provider.baseUrl);
        } catch {
          status[provider.id] = false;
        }
      }
      setProviderStatus(status);
    };
    checkProviders();
  }, []);

  const getActiveProvider = useCallback((): ProviderTarget => {
    try {
      const savedRaw = localStorage.getItem('generatepromptai_providers');
      const savedList = savedRaw ? JSON.parse(savedRaw) : [];
      const enabled = Array.isArray(savedList) ? savedList.filter((p: any) => p.enabled) : [];
      if (enabled.length > 0) return enabled[0];
    } catch {
      // ignore
    }
    // Fallback to first healthy default provider
    const healthyDefault = DEFAULT_PROVIDERS.find(p => providerStatus[p.id]);
    return healthyDefault || DEFAULT_PROVIDERS[0];
  }, [providerStatus]);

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
        generationMode: 'ai' as const,
        provider: getActiveProvider().id,
        model: selectedModel || getActiveProvider().defaultModel,
      } };
    addPrompt(newPrompt);
    setCurrentPrompt(newPrompt);
    addToHistory(newPrompt);
    // Clear draft after successful save
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  };

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setIsGenerating(true);
    setRefinementError(null);

    try {
      const provider = getActiveProvider();
      const model = selectedModel || provider.defaultModel || 'qwen2.5-coder:7b';
      const prompt = await sendChat({
        baseUrl: provider.baseUrl,
        model,
        prompt: input,
        apiKey: provider.apiKey,
      });
      setGeneratedPrompt(prompt);
      setRefinementHistory([prompt]); // Start history with original
      setActiveTab('refine');
    } catch (err) {
      // Fallback to local generation
      const fallback = generateLocalPrompt(input, selectedCategory, promptLanguage, selectedModel);
      setGeneratedPrompt(fallback);
      setRefinementHistory([fallback]);
      setRefinementError(t('promptStudio.errors.generationFailed') || 'AI generation failed, used local template');
      setActiveTab('refine');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async (actionId: string) => {
    if (!generatedPrompt.trim() || isRefining) return;

    const action = refinementActions.find(a => a.id === actionId);
    if (!action) return;

    setIsRefining(true);
    setRefinementError(null);

    try {
      const provider = getActiveProvider();
      const model = selectedModel || provider.defaultModel || 'qwen2.5-coder:7b';

      const systemPrompt = action.systemPrompt(generatedPrompt, promptLanguage, selectedCategory);
      const refined = await sendChat({
        baseUrl: provider.baseUrl,
        model,
        prompt: systemPrompt,
        apiKey: provider.apiKey,
      });

      // Add to history for comparison
      setRefinementHistory(prev => [...prev, refined]);
      setGeneratedPrompt(refined);
    } catch (err) {
      setRefinementError(t('promptStudio.errors.refinementFailed') || 'Refinement failed');
      // Keep original on failure
    } finally {
      setIsRefining(false);
    }
  };

  const handleRetry = () => {
    if (refinementHistory.length > 0) {
      const last = refinementHistory[refinementHistory.length - 1];
      setGeneratedPrompt(last);
    }
  };

  const handleUndoRefinement = () => {
    if (refinementHistory.length > 1) {
      const newHistory = refinementHistory.slice(0, -1);
      setRefinementHistory(newHistory);
      setGeneratedPrompt(newHistory[newHistory.length - 1]);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = generatedPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const exportPrompt = (format: 'txt' | 'md' | 'json') => {
    let content = '';
    let filename = `prompt-${Date.now()}.${format}`;

    if (format === 'json') {
      content = JSON.stringify({
        input,
        generatedPrompt,
        model: selectedModel || getActiveProvider().defaultModel,
        category: selectedCategory,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        language: promptLanguage,
        timestamp: new Date().toISOString(),
      }, null, 2);
    } else if (format === 'md') {
      content = `# Generated Prompt\n\n**Input:** ${input}\n\n**Model:** ${selectedModel || getActiveProvider().defaultModel}\n**Category:** ${selectedCategory}\n**Language:** ${promptLanguage}\n\n---\n\n${generatedPrompt}`;
    } else {
      content = generatedPrompt;
    }

    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentProvider = getActiveProvider();
  const isProviderHealthy = providerStatus[currentProvider.id] === true;

  return (
    <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{t('promptStudio.title')}</h1>
          <p className="mt-1 text-text-secondary">{t('promptStudio.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isProviderHealthy ? 'success' : 'warning'} className="flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${isProviderHealthy ? 'bg-green-400' : 'bg-yellow-400'}`} />
            {t(`promptStudio.providerStatus.${isProviderHealthy ? 'connected' : 'degraded'}`)}
          </Badge>
          <span className="text-xs text-text-muted">{currentProvider.label}</span>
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
                dir={isRTL ? 'rtl' : 'ltr'}
                className={cn('font-mono text-sm', isRTL && 'text-right')}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                placeholder={t('promptStudio.modelProfile')}
                options={modelProfiles.map((m) => ({ value: m.id, label: m.displayName }))}
                dir="ltr"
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
                dir="ltr"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !input.trim()}
                loading={isGenerating}
                className="flex-1 min-w-[150px]"
              >
                {t('promptStudio.generate')}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setActiveTab('refine')}
                disabled={!generatedPrompt || isGenerating}
              >
                {t('promptStudio.enhance')}
              </Button>
              <ExportDropdown onExport={exportPrompt} t={t} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{t('promptStudio.generatedPrompt')}</CardTitle>
            {generatedPrompt && (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={copyToClipboard} aria-label={t('promptStudio.actions.copy')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 012-2h10a2 2 0 012 2v1m-6 2v2m0 0H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2m-6-2H6a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 012-2v-2" /></svg>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleSave} aria-label={t('promptStudio.actions.save')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                </Button>
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {generatedPrompt ? (
              <>
                <div className="relative">
                  <Textarea
                    value={generatedPrompt}
                    onChange={(e) => setGeneratedPrompt(e.target.value)}
                    rows={15}
                    readOnly={!isRefining}
                    className={cn('font-mono text-sm', isRTL && 'text-right')}
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                  {isRefining && (
                    <div className="absolute inset-0 bg-charcoal-900/50 flex items-center justify-center rounded-lg">
                      <div className="flex flex-col items-center gap-2 text-text-primary">
                        <svg className="animate-spin h-8 w-8 text-accent-500" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                        <span>{t('promptStudio.refining')}</span>
                      </div>
                    </div>
                  )}
                </div>

                {refinementError && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    <span>{refinementError}</span>
                    <Button variant="ghost" size="sm" onClick={handleRetry}>{t('common.retry')}</Button>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {refinementActions.map((action) => (
                    <Button
                      key={action.id}
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRefine(action.id)}
                      disabled={isGenerating || isRefining}
                      title={t(action.description)}
                    >
                      {t(action.label)}
                    </Button>
                  ))}
                </div>

                {refinementHistory.length > 1 && (
                  <div className="pt-2 border-t border-border flex items-center gap-2 text-sm text-text-muted">
                    <Button variant="ghost" size="sm" onClick={handleUndoRefinement} disabled={refinementHistory.length <= 1}>
                      {t('promptStudio.undoRefinement')}
                    </Button>
                    <span>{t('promptStudio.refinementVersion', { current: refinementHistory.length - 1, total: refinementHistory.length - 1 })}</span>
                  </div>
                )}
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
8. Risk Assessment & Mitigation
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

