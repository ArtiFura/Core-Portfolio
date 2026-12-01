import { useEffect, useRef } from 'react';

interface NavigationControllerOptions {
  enabled: boolean;
  isLocked: boolean;
  onNext: () => void;
  onPrev: () => void;
  onFirst: () => void;
  onLast: () => void;
  onEscape?: () => void;
  onUserActivity?: () => void;
}

/**
 * Checks whether an event target lives inside an interactive or scrollable child
 * so wheel/keyboard interactions inside embedded product demos don't hijack slides.
 */
function isInsideInteractiveControl(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true;
  if (target.closest('[data-presentation-interactive="true"]')) return true;

  // Check if element or ancestor has internal scroll room
  let el: HTMLElement | null = target;
  while (el && el !== document.body) {
    if (el.dataset.presentationScrollable === 'true') {
      if (el.scrollHeight > el.clientHeight + 4) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function useNavigationController({
  enabled,
  isLocked,
  onNext,
  onPrev,
  onFirst,
  onLast,
  onEscape,
  onUserActivity,
}: NavigationControllerOptions): void {
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      onUserActivity?.();

      if (e.key === 'Escape') {
        onEscape?.();
        return;
      }

      if (isLocked) {
        if (['ArrowRight', 'ArrowLeft', ' ', 'Home', 'End'].includes(e.key)) {
          e.preventDefault();
        }
        return;
      }

      if (isInsideInteractiveControl(e.target) && e.key === ' ') {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          onNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          onPrev();
          break;
        case ' ':
          // Allow Space to advance unless user is focused on a button
          if (document.activeElement instanceof HTMLButtonElement) {
            return;
          }
          e.preventDefault();
          onNext();
          break;
        case 'Home':
          e.preventDefault();
          onFirst();
          break;
        case 'End':
          e.preventDefault();
          onLast();
          break;
      }
    };

    const handleWheel = (e: WheelEvent) => {
      onUserActivity?.();

      if (isInsideInteractiveControl(e.target)) {
        return;
      }

      if (isLocked) {
        e.preventDefault();
        return;
      }

      // Accumulate small trackpad deltas so jitter doesn't skip slides
      wheelAccumRef.current += e.deltaY;

      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      if (wheelAccumRef.current > 45) {
        wheelAccumRef.current = 0;
        onNext();
      } else if (wheelAccumRef.current < -45) {
        wheelAccumRef.current = 0;
        onPrev();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      onUserActivity?.();
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isLocked || !touchStartRef.current || e.changedTouches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const start = touchStartRef.current;
      touchStartRef.current = null;

      if (isInsideInteractiveControl(e.target)) return;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const dt = Date.now() - start.time;

      // Require clear horizontal swipe
      if (dt < 700 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) {
          onNext();
        } else {
          onPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [enabled, isLocked, onNext, onPrev, onFirst, onLast, onEscape, onUserActivity]);
}
