import React, { useEffect,  Suspense, lazy  } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useUIStore, useI18nStore, navigationItems } from './store';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

const Dashboard = lazy(() => import('./pages/Dashboard').then((m) => ({ default: m.Dashboard })));
const PromptStudio = lazy(() => import('./pages/PromptStudio').then((m) => ({ default: m.PromptStudio })));
const AdvancedBuilder = lazy(() => import('./pages/AdvancedBuilder').then((m) => ({ default: m.AdvancedBuilder })));
const ModelProfiles = lazy(() => import('./pages/ModelProfiles').then((m) => ({ default: m.ModelProfiles })));
const TemplatesLibrary = lazy(() => import('./pages/TemplatesLibrary').then((m) => ({ default: m.TemplatesLibrary })));
const History = lazy(() => import('./pages/History').then((m) => ({ default: m.History })));
const Comparison = lazy(() => import('./pages/Comparison').then((m) => ({ default: m.Comparison })));
const Testing = lazy(() => import('./pages/Testing').then((m) => ({ default: m.Testing })));
const CustomInstructions = lazy(() => import('./pages/CustomInstructions').then((m) => ({ default: m.CustomInstructions })));
const ExportCenter = lazy(() => import('./pages/ExportCenter').then((m) => ({ default: m.ExportCenter })));
const ProviderSettings = lazy(() => import('./pages/ProviderSettings').then((m) => ({ default: m.ProviderSettings })));
const AppSettings = lazy(() => import('./pages/AppSettings').then((m) => ({ default: m.AppSettings })));
const Diagnostics = lazy(() => import('./pages/Diagnostics').then((m) => ({ default: m.Diagnostics })));

function App() {
  const { t } = useTranslation();
  const { sidebarOpen, sidebarCollapsed, activeView, setActiveView } = useUIStore();
  const { interfaceLanguage } = useI18nStore();
  const isRTL = interfaceLanguage === 'ar';
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = interfaceLanguage || 'en';
    if (i18n.language !== lang) {
      void i18n.changeLanguage(lang);
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [interfaceLanguage, i18n]);

  return (
    <div className="min-h-screen bg-charcoal-950 text-text-primary transition-all duration-300">
      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        activeView={activeView}
        onNavigate={setActiveView}
        items={navigationItems}
      />
      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        } ${isRTL ? 'mr-64' : 'ml-64'} ${isRTL && sidebarCollapsed ? 'mr-16' : ''}`}
      >
        <Header />
        <main className="p-6 pt-20 min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
          <Suspense fallback={<LoadingSpinner size="lg" />}>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/prompt-studio" element={<PromptStudio />} />
              <Route path="/advanced-builder" element={<AdvancedBuilder />} />
              <Route path="/model-profiles" element={<ModelProfiles />} />
              <Route path="/templates" element={<TemplatesLibrary />} />
              <Route path="/history" element={<History />} />
              <Route path="/comparison" element={<Comparison />} />
              <Route path="/testing" element={<Testing />} />
              <Route path="/custom-instructions" element={<CustomInstructions />} />
              <Route path="/export" element={<ExportCenter />} />
              <Route path="/providers" element={<ProviderSettings />} />
              <Route path="/settings" element={<AppSettings />} />
              <Route path="/diagnostics" element={<Diagnostics />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}

export default App;
