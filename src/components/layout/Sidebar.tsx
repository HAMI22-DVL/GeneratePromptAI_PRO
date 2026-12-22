import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';
import { NavigationItem } from '../../store';
import {
  LayoutDashboard,
  Sparkles,
  GitBranch,
  Cpu,
  Library,
  History,
  GitCompare,
  FlaskConical,
  Puzzle,
  Download,
  Key,
  Settings,
  Activity,
  LucideIcon,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  activeView: string;
  onNavigate: (view: string) => void;
  items: NavigationItem[];
}

type NavigationIconKey =
  | 'LayoutDashboard'
  | 'Sparkles'
  | 'GitBranch'
  | 'Cpu'
  | 'Library'
  | 'History'
  | 'GitCompare'
  | 'FlaskConical'
  | 'Puzzle'
  | 'Download'
  | 'Key'
  | 'Settings'
  | 'Activity';

const iconMap: Record<NavigationIconKey, LucideIcon> = {
  LayoutDashboard,
  Sparkles,
  GitBranch,
  Cpu,
  Library,
  History,
  GitCompare,
  FlaskConical,
  Puzzle,
  Download,
  Key,
  Settings,
  Activity,
};

function resolveIcon(iconName: string): LucideIcon {
  return iconMap[iconName as NavigationIconKey] ?? LayoutDashboard;
}

export function Sidebar({ isOpen, isCollapsed, activeView, onNavigate, items }: SidebarProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isRTL = i18n.language === 'ar';

  const handleClick = (path: string) => {
    const view = path.replace('/', '');
    onNavigate(view);
  };

  if (!isOpen && !isCollapsed) return null;

  return (
    <aside
      className={cn(
        'fixed top-0 z-40 flex flex-col h-screen bg-charcoal-900 border-r border-border transition-all duration-300',
        isCollapsed ? 'w-16' : 'w-72',
        isRTL ? 'right-0' : 'left-0'
      )}
      aria-label="Main navigation"
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-border">
        {!isCollapsed && (
          <Link to="/dashboard" className="flex items-center gap-2" aria-label="GeneratePromptAI PRO">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">GP</span>
            </div>
            <span className="font-semibold text-xl text-text-primary">GeneratePromptAI PRO</span>
          </Link>
        )}
        {isCollapsed && (
          <Link to="/dashboard" className="flex items-center justify-center" aria-label="GeneratePromptAI PRO">
            <div className="w-8 h-8 rounded-lg bg-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">GP</span>
            </div>
          </Link>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
        {items.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          const IconComponent = resolveIcon(item.icon);

          return (
            <Link
              key={item.id}
              to={item.path}
              onClick={() => handleClick(item.path)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-fast',
                isActive
                  ? 'bg-charcoal-800 text-text-primary shadow-soft'
                  : 'text-text-secondary hover:text-text-primary hover:bg-charcoal-800',
                isCollapsed && 'justify-center px-0',
                isRTL && 'rtl:space-x-reverse'
              )}
              title={isCollapsed ? t(item.label) : undefined}
              aria-current={isActive ? 'page' : undefined}
              aria-label={t(item.label)}
            >
              <IconComponent className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              {!isCollapsed && <span className="leading-snug break-words">{t(item.label)}</span>}
              {item.badge && !isCollapsed && (
                <span className="ml-auto px-2 py-0.5 text-xs bg-accent-500/20 text-accent-400 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        {!isCollapsed && (
          <div className="text-xs text-text-muted text-center px-2">
            {t('app.tagline')}
          </div>
        )}
        <div className="mt-2 text-xs text-text-muted text-center px-2">
          v1.0.0
        </div>
      </div>
    </aside>
  );
}
