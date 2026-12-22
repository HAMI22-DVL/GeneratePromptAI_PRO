import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn';
import { Portal } from './Portal';

export interface DropdownItem {
  label: React.ReactNode;
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  divider?: boolean;
}

export interface DropdownProps {
  trigger: React.ReactElement;
  items: DropdownItem[];
  isOpen: boolean;
  onClose: () => void;
  position?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'right-start' | 'right-end' | 'left-start' | 'left-end';
  className?: string;
}

export function Dropdown({
  trigger,
  items,
  isOpen,
  onClose,
  position = 'bottom-start',
  className,
}: DropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const el = triggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const menuWidth = 220;
      const gap = 6;

      let top = rect.bottom + gap;
      let left = rect.left;

      if (position.endsWith('end')) {
        left = rect.right - menuWidth;
      }
      if (position.startsWith('top')) {
        top = rect.top - gap;
      }

      left = Math.max(8, Math.min(left, window.innerWidth - menuWidth - 8));
      top = Math.max(8, Math.min(top, window.innerHeight - 16));

      setCoords({ top, left });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen, position]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div ref={triggerRef} className="inline-flex">
        {trigger}
      </div>
      {isOpen && (
        <Portal>
          <div
            ref={dropdownRef}
            style={{ top: `${coords.top}px`, left: `${coords.left}px`, minWidth: '220px' }}
            className={cn(
              'fixed z-[9999] bg-charcoal-900 border border-border rounded-lg shadow-elevated overflow-hidden py-1',
              className
            )}
            role="menu"
            aria-orientation="vertical"
          >
            {items.map((item, index) => {
              if (item.divider) {
                return (
                  <div key={`divider-${index}`} className="border-t border-border my-1" role="separator" />
                );
              }

              return (
                <button
                  key={index}
                  type="button"
                  disabled={item.disabled}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={() => {
                    if (item.disabled) return;
                    item.onClick();
                    onClose();
                  }}
                  className={cn(
                    'w-full text-left px-3 py-2 text-sm flex items-center gap-2 transition-colors',
                    item.isActive
                      ? 'bg-accent-500/15 text-accent-400 font-medium'
                      : 'text-text-primary hover:bg-charcoal-800',
                    item.disabled && 'opacity-50 cursor-not-allowed'
                  )}
                  role="menuitem"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Portal>
      )}
    </>
  );
}
