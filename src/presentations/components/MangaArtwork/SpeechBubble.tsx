import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { DialogueBubbleConfig } from '../../types';
import {
  DEFAULT_TYPING_MS,
  getCharDelayMs,
  getTailTransformOrigin,
} from '../../engine/dialogueTiming';

export type DialoguePhase =
  | 'HIDDEN'
  | 'ENTERING'
  | 'TYPING'
  | 'READING'
  | 'DISMISSING';

export interface SpeechBubbleProps {
  bubble: DialogueBubbleConfig;
  /** Whether this bubble should begin its entrance + typewriter sequence */
  active?: boolean;
  /** Triggers smooth shrink-to-character dismissal */
  isDismissing?: boolean;
  /** Extra delay in seconds before entrance starts */
  startDelaySec?: number;
  /** Optional relative offset toward speaker center when shrinking out */
  shrinkTargetOffset?: { x: number; y: number };
  /** Compact mode for mobile dialogue strip */
  compact?: boolean;
  /** Respect prefers-reduced-motion */
  reducedMotion?: boolean;
  onTypingStart?: (bubble: DialogueBubbleConfig) => void;
  onTypingComplete?: (bubble: DialogueBubbleConfig) => void;
  onDismissComplete?: (bubble: DialogueBubbleConfig) => void;
}

const DEFAULT_ENTRANCE_SEC = 0.28;
const DEFAULT_DISMISS_SEC = 0.34;

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  bubble,
  active = true,
  isDismissing = false,
  startDelaySec = 0,
  shrinkTargetOffset,
  compact = false,
  reducedMotion = false,
  onTypingStart,
  onTypingComplete,
  onDismissComplete,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const typedTextRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);

  const onTypingStartRef = useRef(onTypingStart);
  const onTypingCompleteRef = useRef(onTypingComplete);
  const onDismissCompleteRef = useRef(onDismissComplete);
  useEffect(() => {
    onTypingStartRef.current = onTypingStart;
    onTypingCompleteRef.current = onTypingComplete;
    onDismissCompleteRef.current = onDismissComplete;
  });

  const tail = compact ? 'none' : (bubble.tailDirection ?? 'bottom-left');
  const variant = bubble.variant ?? 'speech';
  const transformOrigin = getTailTransformOrigin(tail);

  const bubbleClass =
    variant === 'thought'
      ? 'manga-speech-bubble-thought'
      : variant === 'system'
      ? 'manga-speech-bubble-system'
      : 'manga-speech-bubble';

  useEffect(() => {
    const rootEl = rootRef.current;
    const textEl = typedTextRef.current;
    const cursorEl = cursorRef.current;
    if (!rootEl || !textEl || !cursorEl) return;

    let timerId: number | null = null;
    let readingTimerId: number | null = null;
    let cancelled = false;
    let currentTween: gsap.core.Tween | null = null;

    const clearTimers = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      if (readingTimerId !== null) {
        window.clearTimeout(readingTimerId);
        readingTimerId = null;
      }
      if (currentTween) {
        currentTween.kill();
        currentTween = null;
      }
    };

    const entranceSec = bubble.animation?.entranceDuration ?? DEFAULT_ENTRANCE_SEC;
    const typingSpeedMs = Math.min(45, Math.max(25, bubble.animation?.typingSpeed ?? DEFAULT_TYPING_MS));
    const readingSec = bubble.animation?.readingDuration;
    const dismissSec = bubble.animation?.dismissalDuration ?? DEFAULT_DISMISS_SEC;

    if (isDismissing) {
      clearTimers();
      if (!textEl.textContent) {
        textEl.textContent = bubble.text;
      }
      cursorEl.style.display = 'none';
      const exitX = shrinkTargetOffset?.x ?? (tail.includes('left') ? -26 : tail.includes('right') ? 26 : 0);
      const exitY = shrinkTargetOffset?.y ?? (tail.includes('top') ? -24 : 24);

      if (reducedMotion) {
        currentTween = gsap.to(rootEl, {
          opacity: 0,
          duration: 0.14,
          ease: 'power2.in',
          onComplete: () => {
            if (!cancelled) onDismissCompleteRef.current?.(bubble);
          },
        });
      } else {
        currentTween = gsap.to(rootEl, {
          scale: 0,
          x: exitX,
          y: exitY,
          opacity: 0,
          duration: dismissSec,
          ease: 'power2.in',
          transformOrigin,
          onComplete: () => {
            if (!cancelled) onDismissCompleteRef.current?.(bubble);
          },
        });
      }

      return () => {
        cancelled = true;
        clearTimers();
      };
    }

    if (!active) {
      textEl.textContent = '';
      cursorEl.style.display = 'none';
      gsap.set(rootEl, {
        opacity: 0,
        scale: reducedMotion ? 1 : 0.7,
        x: 0,
        y: reducedMotion ? 0 : tail.includes('top') ? -6 : 6,
        transformOrigin,
      });
      return () => {
        cancelled = true;
        clearTimers();
      };
    }

    if (reducedMotion) {
      textEl.textContent = bubble.text;
      cursorEl.style.display = 'none';
      gsap.set(rootEl, { opacity: 0, scale: 1, x: 0, y: 0 });
      currentTween = gsap.to(rootEl, {
        opacity: 1,
        duration: 0.16,
        delay: startDelaySec,
        ease: 'power1.out',
        onStart: () => {
          if (!cancelled) onTypingStartRef.current?.(bubble);
        },
        onComplete: () => {
          if (!cancelled) onTypingCompleteRef.current?.(bubble);
        },
      });
      return () => {
        cancelled = true;
        clearTimers();
      };
    }

    // Reset before entrance -> typing lifecycle
    textEl.textContent = '';
    cursorEl.style.display = 'none';
    gsap.set(rootEl, {
      opacity: 0,
      scale: 0.7,
      x: 0,
      y: tail.includes('top') ? -8 : 8,
      transformOrigin,
    });

    const runDismissAfterReading = () => {
      if (cancelled || typeof readingSec !== 'number' || readingSec <= 0) return;
      readingTimerId = window.setTimeout(() => {
        if (cancelled) return;
        const exitX = shrinkTargetOffset?.x ?? (tail.includes('left') ? -24 : tail.includes('right') ? 24 : 0);
        const exitY = shrinkTargetOffset?.y ?? (tail.includes('top') ? -22 : 22);
        currentTween = gsap.to(rootEl, {
          scale: 0,
          x: exitX,
          y: exitY,
          opacity: 0,
          duration: dismissSec,
          ease: 'power2.in',
          transformOrigin,
          onComplete: () => {
            if (!cancelled) onDismissCompleteRef.current?.(bubble);
          },
        });
      }, readingSec * 1000);
    };

    const startTyping = () => {
      if (cancelled) return;
      cursorEl.style.display = 'inline-block';
      onTypingStartRef.current?.(bubble);

      const fullText = bubble.text;
      let index = 0;

      const step = () => {
        if (cancelled) return;
        index += 1;
        textEl.textContent = fullText.slice(0, index);

        if (index >= fullText.length) {
          cursorEl.style.display = 'none';
          onTypingCompleteRef.current?.(bubble);
          runDismissAfterReading();
          return;
        }

        const nextDelay = getCharDelayMs(fullText[index - 1], typingSpeedMs);
        timerId = window.setTimeout(step, nextDelay);
      };

      if (fullText.length === 0) {
        cursorEl.style.display = 'none';
        onTypingCompleteRef.current?.(bubble);
        runDismissAfterReading();
        return;
      }

      timerId = window.setTimeout(step, 55);
    };

    currentTween = gsap.to(rootEl, {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      duration: entranceSec,
      delay: startDelaySec,
      ease: 'back.out(1.45)',
      transformOrigin,
      onComplete: startTyping,
    });

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [
    active,
    bubble,
    isDismissing,
    reducedMotion,
    shrinkTargetOffset?.x,
    shrinkTargetOffset?.y,
    startDelaySec,
    tail,
    transformOrigin,
  ]);

  return (
    <div
      ref={rootRef}
      data-bubble-id={bubble.id}
      data-character-id={bubble.characterId ?? ''}
      className={bubbleClass}
      style={{
        padding: compact ? '9px 13px' : '11px 15px',
        maxWidth: compact ? '100%' : '295px',
        minWidth: compact ? '0' : '175px',
        width: compact ? '100%' : undefined,
        color: '#F5F2EB',
        fontFamily: 'var(--font-body, sans-serif)',
        fontSize: compact ? '0.8rem' : '0.82rem',
        lineHeight: 1.48,
        letterSpacing: '0.01em',
        willChange: 'transform, opacity',
        transformOrigin,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '0.62rem',
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: variant === 'system' ? '#4ade80' : '#F5D76E',
          marginBottom: '5px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span
          style={{
            width: '5px',
            height: '5px',
            borderRadius: variant === 'thought' ? '99px' : '1px',
            background: variant === 'system' ? '#4ade80' : '#D4AF37',
            display: 'inline-block',
          }}
        />
        {bubble.speaker}
      </div>

      {/* Two-layer grid prevents layout jumping while typewriter characters stream */}
      <div style={{ display: 'grid', alignItems: 'start' }}>
        <p
          aria-hidden="true"
          style={{
            gridArea: '1 / 1',
            margin: 0,
            color: 'rgba(245, 242, 235, 0.96)',
            visibility: 'hidden',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {bubble.text}
        </p>
        <p
          aria-live="polite"
          style={{
            gridArea: '1 / 1',
            margin: 0,
            color: 'rgba(245, 242, 235, 0.96)',
          }}
        >
          <span ref={typedTextRef} />
          <span ref={cursorRef} className="moto-type-cursor" style={{ display: 'none' }} aria-hidden="true" />
        </p>
      </div>

      {tail !== 'none' && (
        <svg
          width="18"
          height="14"
          viewBox="0 0 18 14"
          style={{
            position: 'absolute',
            ...(tail === 'bottom-left' && { bottom: '-13px', left: '22px' }),
            ...(tail === 'bottom-right' && { bottom: '-13px', right: '22px', transform: 'scaleX(-1)' }),
            ...(tail === 'top-left' && { top: '-13px', left: '22px', transform: 'scaleY(-1)' }),
            ...(tail === 'top-right' && { top: '-13px', right: '22px', transform: 'scale(-1, -1)' }),
          }}
        >
          <path
            d="M 1 0 L 14 0 L 4 13 Z"
            fill={variant === 'system' ? '#0b120f' : '#101012'}
            stroke={variant === 'system' ? 'rgba(74,222,128,0.65)' : '#F5D76E'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1="0"
            y1="0"
            x2="16"
            y2="0"
            stroke={variant === 'system' ? '#0b120f' : '#101012'}
            strokeWidth="2.5"
          />
        </svg>
      )}
    </div>
  );
};
