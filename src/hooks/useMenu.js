import { useCallback, useEffect, useRef, useState } from 'react';

// Shared behaviour for the units and day dropdowns (WAI-ARIA menu button pattern):
// opens from a button, closes on outside click / Escape / Tab, arrow keys move focus.
export function useMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const getItems = () => [...(menuRef.current?.querySelectorAll('[role^="menuitem"]') ?? [])];

  const close = useCallback((returnFocus = false) => {
    setIsOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  const toggle = useCallback(() => setIsOpen((open) => !open), []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const items = getItems();
    (items.find((item) => item.getAttribute('aria-checked') === 'true') ?? items[0])?.focus();

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) close();
    }
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, close]);

  function handleButtonKeyDown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
    }
  }

  function handleMenuKeyDown(event) {
    const items = getItems();
    const index = items.indexOf(document.activeElement);
    const focusAt = (i) => items[(i + items.length) % items.length]?.focus();

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusAt(index + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusAt(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusAt(0);
        break;
      case 'End':
        event.preventDefault();
        focusAt(items.length - 1);
        break;
      case 'Escape':
        event.preventDefault();
        close(true);
        break;
      case 'Tab':
        close();
        break;
      default:
    }
  }

  return {
    isOpen,
    toggle,
    close,
    rootRef,
    buttonProps: {
      ref: buttonRef,
      onClick: toggle,
      onKeyDown: handleButtonKeyDown,
      'aria-haspopup': 'menu',
      'aria-expanded': isOpen,
    },
    menuProps: { ref: menuRef, role: 'menu', onKeyDown: handleMenuKeyDown },
  };
}
