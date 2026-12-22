export type Language = 'en' | 'fr' | 'ar';
export type Theme = 'dark' | 'light' | 'system';
export type Direction = 'ltr' | 'rtl';

export interface PromptCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
  children?: NavigationItem[];
}

export interface PromptTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  content: string;
  variables: TemplateVariable[];
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface TemplateVariable {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'boolean' | 'number';
  required: boolean;
  defaultValue?: string;
  options?: string[];
  description?: string;
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  originalInput: string;
  category: string;
  tags: string[];
  modelProfileId: string | null;
  promptLanguage: Language;
  interfaceLanguage: Language;
  isFavorite: boolean;
  version: number;
  parentId: string | null;
  createdAt: string;
  updatedAt: string;
  metadata: PromptMetadata;
}

export interface PromptMetadata {
  wordCount: number;
  characterCount: number;
  estimatedTokens: number;
  generationMode: 'local' | 'ai';
  provider?: string;
  model?: string;
  qualityScore?: QualityScore;
}

export interface QualityScore {
  clarity: number;
  specificity: number;
  completeness: number;
  consistency: number;
  actionability: number;
  compatibility: number;
  feasibility: number;
  overall: number;
}

export interface ModelProfile {
  id: string;
  name: string;
  displayName: string;
  provider: ProviderType;
  modelId: string;
  description: string;
  contextWindow: number;
  maxOutputTokens: number;
  supportsTools: boolean;
  supportsVision: boolean;
  supportsAudio: boolean;
  supportsStructuredOutput: boolean;
  systemPromptSupport: boolean;
  developerPromptSupport: boolean;
  promptConventions: string;
  parameterDefaults: Record<string, unknown>;
  capabilities: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProviderType = 'openai' | 'anthropic' | 'gemini' | 'openrouter' | 'qwen' | 'custom';

export interface ProviderConfig {
  id: string;
  name: string;
  provider: ProviderType;
  apiKey: string;
  baseUrl?: string;
  organizationId?: string;
  timeout: number;
  maxRetries: number;
  models: string[];
  customModels: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  localUrl?: string;  // URL لخدمات المحلية (Ollama/FreeLLMAPI)
  isLocal?: boolean;  // هل هذه الخدمة خدمة محلية؟
}

export interface PromptVersion {
  id: string;
  promptId: string;
  version: number;
  content: string;
  title: string;
  changeDescription: string;
  createdAt: string;
}

export interface ComparisonResult {
  promptA: Prompt;
  promptB: Prompt;
  differences: DiffItem[];
  similarity: number;
}

export interface DiffItem {
  type: 'added' | 'removed' | 'modified';
  path: string;
  oldValue?: string;
  newValue?: string;
  description: string;
}

export interface EvaluationResult {
  id: string;
  promptId: string;
  criteria: EvaluationCriteria;
  scores: Record<keyof EvaluationCriteria, number>;
  overallScore: number;
  feedback: string;
  evaluatedAt: string;
  evaluator: 'local' | 'ai';
}

export interface EvaluationCriteria {
  clarity: number;
  specificity: number;
  completeness: number;
  consistency: number;
  feasibility: number;
  compatibility: number;
  actionability: number;
  overall: number;  // Score إجمالي الوزن
}

export interface CustomComponent {
  id: string;
  name: string;
  type: ComponentType;
  content: string;
  tags: string[];
  category: string;
  isGlobal: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ComponentType = 'instruction' | 'constraint' | 'example' | 'format' | 'workflow' | 'validation';

export interface ExportOptions {
  format: ExportFormat;
  includeMetadata: boolean;
  includeVersionHistory: boolean;
  includeEvaluation: boolean;
  formatCodeBlocks: boolean;
  preserveFormatting: boolean;
}

export type ExportFormat = 'txt' | 'md' | 'json' | 'html' | 'pdf';

export interface AppSettings {
  general: GeneralSettings;
  appearance: AppearanceSettings;
  editor: EditorSettings;
  language: LanguageSettings;
  advanced: AdvancedSettings;
  data: DataSettings;
}

export interface GeneralSettings {
  startupBehavior: 'welcome' | 'dashboard' | 'lastSession';
  autoSave: boolean;
  autoSaveInterval: number;
  confirmDeletions: boolean;
  showWelcomeScreen: boolean;
}

export interface AppearanceSettings {
  theme: Theme;
  fontSize: number;
  fontFamily: string;
  compactMode: boolean;
  animations: boolean;
  highContrast: boolean;
}

export interface EditorSettings {
  wordWrap: boolean;
  lineNumbers: boolean;
  minimap: boolean;
  bracketMatching: boolean;
  autoClosingBrackets: boolean;
  formatOnSave: boolean;
  tabSize: number;
}

export interface LanguageSettings {
  interfaceLanguage: Language;
  defaultPromptLanguage: Language;
  dateFormat: string;
  numberFormat: string;
  rtlSupport: boolean;
}

export interface AdvancedSettings {
  debugMode: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  telemetry: boolean;
  hardwareAcceleration: boolean;
  localProvider?: string;  // Provider local (Ollama/FreeLLMAPI)
  localBaseUrl?: string;   // URL الأساسي للاتصال المحلي
  localTimeout?: number;   // مهلة الاتصال (ثواني)
}

export interface DataSettings {
  databasePath: string;
  backupEnabled: boolean;
  backupInterval: number;
  maxHistoryItems: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: number;
  children?: NavigationItem[];
}

export interface SearchResult {
  id: string;
  type: 'prompt' | 'template' | 'component' | 'history';
  title: string;
  description: string;
  path: string;
  metadata?: Record<string, unknown>;
}