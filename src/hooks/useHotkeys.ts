import { useEffect } from 'react';

type HotkeyHandler = () => void;

interface HotkeyMap {
  [key: string]: HotkeyHandler;
}

export function useHotkeys(hotkeys: HotkeyMap): void;
export function useHotkeys(key: string, handler: HotkeyHandler): void;
export function useHotkeys(
  keyOrMap: string | HotkeyMap,
  handler?: HotkeyHandler
): void {
  useEffect(() => {
    const map: HotkeyMap = typeof keyOrMap === 'string'
      ? { [keyOrMap]: handler! }
      : keyOrMap;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger if user is typing in an input/textarea
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      const pressed: string[] = [];
      if (event.ctrlKey || event.metaKey) pressed.push('ctrl');
      if (event.shiftKey) pressed.push('shift');
      if (event.altKey) pressed.push('alt');
      pressed.push(event.key.toLowerCase());

      const combo = pressed.join('+');
      const action = map[combo];
      if (action) {
        event.preventDefault();
        action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyOrMap, handler]);
}