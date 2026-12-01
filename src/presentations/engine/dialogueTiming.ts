import type { DialogueBubbleConfig } from '../types';

export const DEFAULT_TYPING_MS = 34;

export function getTailTransformOrigin(
  tailDirection: DialogueBubbleConfig['tailDirection']
): string {
  switch (tailDirection) {
    case 'bottom-left':
      return '18% 100%';
    case 'bottom-right':
      return '82% 100%';
    case 'top-left':
      return '18% 0%';
    case 'top-right':
      return '82% 0%';
    case 'none':
    default:
      return '50% 50%';
  }
}

export function getCharDelayMs(char: string, baseMs: number): number {
  if (char === '.' || char === '!' || char === '?' || char === '—') {
    return baseMs + 210;
  }
  if (char === ',' || char === ';' || char === ':') {
    return baseMs + 120;
  }
  return baseMs;
}

export function estimateTypingDurationMs(text: string, baseMs = DEFAULT_TYPING_MS): number {
  let total = 0;
  for (let i = 0; i < text.length; i += 1) {
    total += getCharDelayMs(text[i], baseMs);
  }
  return total;
}
