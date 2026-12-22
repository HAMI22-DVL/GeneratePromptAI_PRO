import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import type {
  Language,
  Theme,
  Prompt,
  PromptTemplate,
  ModelProfile,
  ProviderConfig,
  CustomComponent,
  AppSettings,
  NavigationItem,
} from '../types';

// Re-export NavigationItem for components that need it
export type { NavigationItem };

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  activeView: string;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveView: (view: string) => void;
}

interface I18nState {
  interfaceLanguage: Language;
  promptLanguage: Language;
  setInterfaceLanguage: (lang: Language) => void;
  setPromptLanguage: (lang: Language) => void;
}

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface PromptState {
  currentPrompt: Prompt | null;
  prompts: Prompt[];
  templates: PromptTemplate[];
  modelProfiles: ModelProfile[];
  providerConfigs: ProviderConfig[];
  customComponents: CustomComponent[];
  history: Prompt[];
  favorites: string[];
  recentPrompts: string[];
  searchQuery: string;
  selectedCategory: string | null;
  currentProvider: string | null;
  currentModel: string | null;
  evaluationScores: Record<string, number>;
  localConnection: 'disabled' | 'ollama' | 'freeLLM' | 'connecting';
  localBaseUrl: string;
  localTimeout: number;
  setCurrentPrompt: (prompt: Prompt | null) => void;
  addPrompt: (prompt: Prompt) => void;
  updatePrompt: (id: string, updates: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  addTemplate: (template: PromptTemplate) => void;
  updateTemplate: (id: string, updates: Partial<PromptTemplate>) => void;
  deleteTemplate: (id: string) => void;
  addModelProfile: (profile: ModelProfile) => void;
  updateModelProfile: (id: string, updates: Partial<ModelProfile>) => void;
  deleteModelProfile: (id: string) => void;
  addProviderConfig: (config: ProviderConfig) => void;
  updateProviderConfig: (id: string, updates: Partial<ProviderConfig>) => void;
  deleteProviderConfig: (id: string) => void;
  addCustomComponent: (component: CustomComponent) => void;
  updateCustomComponent: (id: string, updates: Partial<CustomComponent>) => void;
  deleteCustomComponent: (id: string) => void;
  addToHistory: (prompt: Prompt) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setCurrentProvider: (provider: string | null) => void;
  setCurrentModel: (model: string | null) => void;
  setEvaluationScores: (scores: Record<string, number>) => void;
  setLocalConnection: (status: 'disabled' | 'ollama' | 'freeLLM' | 'connecting') => void;
  setLocalBaseUrl: (url: string) => void;
  setLocalTimeout: (timeout: number) => void;
}

interface SettingsState {
  settings: AppSettings;
  updateSettings: (section: keyof AppSettings, updates: Partial<AppSettings[keyof AppSettings]>) => void;
  resetSettings: () => void;
}

const defaultSettings: AppSettings = {
  general: {
    startupBehavior: 'dashboard',
    autoSave: true,
    autoSaveInterval: 30,
    confirmDeletions: true,
    showWelcomeScreen: true,
  },
  appearance: {
    theme: 'dark',
    fontSize: 14,
    fontFamily: 'Inter',
    compactMode: false,
    animations: true,
    highContrast: false,
  },
  editor: {
    wordWrap: true,
    lineNumbers: true,
    minimap: false,
    bracketMatching: true,
    autoClosingBrackets: true,
    formatOnSave: false,
    tabSize: 2,
  },
  language: {
    interfaceLanguage: 'en',
    defaultPromptLanguage: 'en',
    dateFormat: 'YYYY-MM-DD',
    numberFormat: 'en-US',
    rtlSupport: true,
  },
  advanced: {
    debugMode: false,
    logLevel: 'info',
    telemetry: false,
    hardwareAcceleration: true,
  },
  data: {
    databasePath: '',
    backupEnabled: true,
    backupInterval: 7,
    maxHistoryItems: 1000,
  },
};

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: true,
        sidebarCollapsed: false,
        activeView: 'dashboard',
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
        toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
        setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
        setActiveView: (view) => set({ activeView: view }),
      }),
      { name: 'gpai-ui' }
    ),
    { name: 'UIStore' }
  )
);

export const useI18nStore = create<I18nState>()(
  devtools(
    persist(
      (set) => ({
        interfaceLanguage: 'en',
        promptLanguage: 'en',
        setInterfaceLanguage: (lang) => set({ interfaceLanguage: lang }),
        setPromptLanguage: (lang) => set({ promptLanguage: lang }),
      }),
      { name: 'gpai-i18n' }
    ),
    { name: 'I18nStore' }
  )
);

export const useThemeStore = create<ThemeState>()(
  devtools(
    persist(
      (set) => ({
        theme: 'dark',
        setTheme: (theme) => set({ theme }),
      }),
      { name: 'gpai-theme' }
    ),
    { name: 'ThemeStore' }
  )
);

export const usePromptStore = create<PromptState>()(
  devtools(
    persist(
      (set) => ({
        currentPrompt: null,
        prompts: [],
        templates: [],
        modelProfiles: [],
        providerConfigs: [],
        customComponents: [],
        history: [],
        favorites: [],
        recentPrompts: [],
        searchQuery: '',
        selectedCategory: null,
        currentProvider: null,
        currentModel: null,
        evaluationScores: {},
        localConnection: 'disabled',
        localBaseUrl: 'http://127.0.0.1:37222',
        localTimeout: 30,
        setCurrentPrompt: (prompt) => set({ currentPrompt: prompt }),
        addPrompt: (prompt) => set((state) => ({ prompts: [prompt, ...state.prompts] })),
        updatePrompt: (id, updates) =>
          set((state) => ({
            prompts: state.prompts.map((p) => (p.id === id ? { ...p, ...updates } : p)),
            currentPrompt: state.currentPrompt?.id === id ? { ...state.currentPrompt, ...updates } : state.currentPrompt,
          })),
        deletePrompt: (id) =>
          set((state) => ({
            prompts: state.prompts.filter((p) => p.id !== id),
            currentPrompt: state.currentPrompt?.id === id ? null : state.currentPrompt,
          })),
        addTemplate: (template) => set((state) => ({ templates: [template, ...state.templates] })),
        updateTemplate: (id, updates) =>
          set((state) => ({
            templates: state.templates.map((t) => (t.id === id ? { ...t, ...updates } : t)),
          })),
        deleteTemplate: (id) =>
          set((state) => ({ templates: state.templates.filter((t) => t.id !== id) })),
        addModelProfile: (profile) => set((state) => ({ modelProfiles: [profile, ...state.modelProfiles] })),
        updateModelProfile: (id, updates) =>
          set((state) => ({
            modelProfiles: state.modelProfiles.map((m) => (m.id === id ? { ...m, ...updates } : m)),
          })),
        deleteModelProfile: (id) =>
          set((state) => ({ modelProfiles: state.modelProfiles.filter((m) => m.id !== id) })),
        addProviderConfig: (config) => set((state) => ({ providerConfigs: [config, ...state.providerConfigs] })),
        updateProviderConfig: (id, updates) =>
          set((state) => ({
            providerConfigs: state.providerConfigs.map((c) => (c.id === id ? { ...c, ...updates } : c)),
          })),
        deleteProviderConfig: (id) =>
          set((state) => ({ providerConfigs: state.providerConfigs.filter((c) => c.id !== id) })),
        addCustomComponent: (component) =>
          set((state) => ({ customComponents: [component, ...state.customComponents] })),
        updateCustomComponent: (id, updates) =>
          set((state) => ({
            customComponents: state.customComponents.map((c) => (c.id === id ? { ...c, ...updates } : c)),
          })),
        deleteCustomComponent: (id) =>
          set((state) => ({ customComponents: state.customComponents.filter((c) => c.id !== id) })),
        addToHistory: (prompt) =>
          set((state) => ({
            history: [prompt, ...state.history].slice(0, 1000),
            recentPrompts: [prompt.id, ...state.recentPrompts.filter((id) => id !== prompt.id)].slice(0, 10),
          })),
        toggleFavorite: (id) =>
          set((state) => ({
            favorites: state.favorites.includes(id)
              ? state.favorites.filter((f) => f !== id)
              : [id, ...state.favorites],
          })),
        setSearchQuery: (query) => set({ searchQuery: query }),
        setSelectedCategory: (category) => set({ selectedCategory: category }),
        setLocalConnection: (status: 'disabled' | 'ollama' | 'freeLLM' | 'connecting') =>
          set({ localConnection: status }),
        setLocalBaseUrl: (url: string) => set({ localBaseUrl: url }),
        setLocalTimeout: (timeout: number) => set({ localTimeout: timeout }),
        setCurrentProvider: (provider: string | null) =>
          set({ currentProvider: provider }),
        setCurrentModel: (model: string | null) => set({ currentModel: model }),
        setEvaluationScores: (scores: Record<string, number>) =>
          set({ evaluationScores: scores }),
      }),
      { name: 'gpai-prompts' }
    ),
    { name: 'PromptStore' }
  )
);

export const useSettingsStore = create<SettingsState>()(
  devtools(
    persist(
      (set) => ({
        settings: defaultSettings,
        updateSettings: (section, updates) =>
          set((state) => ({
            settings: {
              ...state.settings,
              [section]: { ...state.settings[section], ...updates },
            },
          })),
        resetSettings: () => set({ settings: defaultSettings }),
      }),
      { name: 'gpai-settings' }
    ),
    { name: 'SettingsStore' }
  )
);

export const navigationItems: NavigationItem[] = [
  { id: 'dashboard', label: 'navigation.dashboard', icon: 'LayoutDashboard', path: '/dashboard' },
  { id: 'promptStudio', label: 'navigation.promptStudio', icon: 'Sparkles', path: '/prompt-studio' },
  { id: 'advancedBuilder', label: 'navigation.advancedBuilder', icon: 'GitBranch', path: '/advanced-builder' },
  { id: 'modelProfiles', label: 'navigation.modelProfiles', icon: 'Cpu', path: '/model-profiles' },
  { id: 'templatesLibrary', label: 'navigation.templatesLibrary', icon: 'Library', path: '/templates' },
  { id: 'history', label: 'navigation.history', icon: 'History', path: '/history' },
  { id: 'comparison', label: 'navigation.comparison', icon: 'GitCompare', path: '/comparison' },
  { id: 'testing', label: 'navigation.testing', icon: 'FlaskConical', path: '/testing' },
  { id: 'customInstructions', label: 'navigation.customInstructions', icon: 'Puzzle', path: '/custom-instructions' },
  { id: 'exportCenter', label: 'navigation.exportCenter', icon: 'Download', path: '/export' },
  { id: 'providerSettings', label: 'navigation.providerSettings', icon: 'Key', path: '/providers' },
  { id: 'appSettings', label: 'navigation.appSettings', icon: 'Settings', path: '/settings' },
  { id: 'diagnostics', label: 'navigation.diagnostics', icon: 'Activity', path: '/diagnostics' },
];

export const promptCategories = [
  { id: 'textGeneration', label: 'promptEngine.categories.textGeneration', icon: 'FileText', color: 'accent' },
  { id: 'codeGeneration', label: 'promptEngine.categories.codeGeneration', icon: 'Code', color: 'emerald' },
  { id: 'webDevelopment', label: 'promptEngine.categories.webDevelopment', icon: 'Globe', color: 'sky' },
  { id: 'mobileDevelopment', label: 'promptEngine.categories.mobileDevelopment', icon: 'Smartphone', color: 'violet' },
  { id: 'imageGeneration', label: 'promptEngine.categories.imageGeneration', icon: 'Image', color: 'rose' },
  { id: 'videoGeneration', label: 'promptEngine.categories.videoGeneration', icon: 'Video', color: 'orange' },
  { id: 'audioGeneration', label: 'promptEngine.categories.audioGeneration', icon: 'Music', color: 'amber' },
  { id: 'gameDevelopment', label: 'promptEngine.categories.gameDevelopment', icon: 'Gamepad2', color: 'fuchsia' },
  { id: 'businessPlanning', label: 'promptEngine.categories.businessPlanning', icon: 'Briefcase', color: 'blue' },
  { id: 'marketing', label: 'promptEngine.categories.marketing', icon: 'Megaphone', color: 'pink' },
  { id: 'documentation', label: 'promptEngine.categories.documentation', icon: 'BookOpen', color: 'indigo' },
  { id: 'education', label: 'promptEngine.categories.education', icon: 'GraduationCap', color: 'teal' },
  { id: 'dataAnalysis', label: 'promptEngine.categories.dataAnalysis', icon: 'BarChart3', color: 'cyan' },
  { id: 'automation', label: 'promptEngine.categories.automation', icon: 'Zap', color: 'lime' },
  { id: 'robotics', label: 'promptEngine.categories.robotics', icon: 'Bot', color: 'slate' },
  { id: 'creativeWriting', label: 'promptEngine.categories.creativeWriting', icon: 'Feather', color: 'purple' },
  { id: 'custom', label: 'promptEngine.categories.custom', icon: 'Plus', color: 'gray' },
];