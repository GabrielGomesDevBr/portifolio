import { useEffect, useRef } from 'react';

export interface KeybindingOptions {
  /** Key value to match (case-insensitive, e.g. 'k', 'Escape', '/'). */
  key: string;
  /** Require Cmd (macOS) or Ctrl (Windows/Linux). Defaults to false. */
  metaOrCtrl?: boolean;
  /** Require Shift key when explicitly set. */
  shift?: boolean;
  /** Require Alt/Option key when explicitly set. Defaults to false. */
  alt?: boolean;
  /** Enable or disable the listener dynamically. Defaults to true. */
  enabled?: boolean;
  /** Allow firing while focus is inside an input, textarea, select, or contenteditable. Defaults to false. */
  allowInInputs?: boolean;
  /** Call event.preventDefault() when matched. Defaults to true. */
  preventDefault?: boolean;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

/**
 * Global keyboard shortcut hook that safely ignores form fields unless
 * explicitly opted in via `allowInInputs: true`.
 */
export function useKeybinding(
  options: KeybindingOptions,
  handler: (event: KeyboardEvent) => void,
): void {
  const {
    key,
    metaOrCtrl = false,
    shift,
    alt = false,
    enabled = true,
    allowInInputs = false,
    preventDefault = true,
  } = options;

  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!enabled) return;

    const targetKey = key.toLowerCase();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== targetKey) return;

      const hasMetaOrCtrl = event.metaKey || event.ctrlKey;
      if (metaOrCtrl !== hasMetaOrCtrl) return;
      if (typeof shift === 'boolean' && event.shiftKey !== shift) return;
      if (event.altKey !== alt) return;

      if (!allowInInputs && isEditableElement(event.target)) {
        return;
      }

      if (preventDefault) {
        event.preventDefault();
      }
      handlerRef.current(event);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [key, metaOrCtrl, shift, alt, enabled, allowInInputs, preventDefault]);
}
