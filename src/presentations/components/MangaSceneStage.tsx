import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type {
  AudienceType,
  BackgroundId,
  CharacterId,
  CharacterState,
  DialogueBubbleConfig,
  LifecyclePhase,
  ObjectId,
  ObjectState,
  SlideConfig,
} from '../types';
import {
  computeOffscreenOffset,
  planSlideTransition,
  type ViewportBounds,
} from '../engine/transitionPlanner';
import { MangaDefinitions } from './MangaArtwork/MangaDefinitions';
import { MangaBackground } from './MangaArtwork/MangaBackgrounds';
import { MangaCharacter } from './MangaArtwork/MangaCharacters';
import { MangaObject } from './MangaArtwork/MangaObjects';
import { MangaEffects } from './MangaArtwork/MangaEffects';
import { SpeechBubble } from './MangaArtwork/SpeechBubble';
import { ProductScreen } from './ProductScreen';
import { ArtifuraSymbol, ArtifuraLambdaGlyph } from '../../components/ArtifuraIntro';

interface MangaSceneStageProps {
  audience: AudienceType;
  outgoingSlide: SlideConfig | null;
  incomingSlide: SlideConfig;
  lifecycle: LifecyclePhase;
  direction: 'forward' | 'backward';
  reducedMotion: boolean;
  onTransitionStarted: () => void;
  onTransitionComplete: () => void;
  onOpenInquiry?: (type: 'college' | 'business' | 'startup' | 'enterprise') => void;
  onSwitchPresentation?: (route: 'for-colleges' | 'for-orgs') => void;
  onRestart?: () => void;
}

const COLLEGE_CAST: CharacterId[] = ['aarav', 'prof-sen', 'dean-rao'];
const ORG_CAST: CharacterId[] = ['maya', 'karan', 'rohan'];
const ALL_OBJECTS: ObjectId[] = [
  'workstation-desk',
  'dual-monitor',
  'open-laptop',
  'paper-chaos',
  'hologram-hub',
  'server-rack',
];

function resolveBubbleCharacterId(bubble: DialogueBubbleConfig): CharacterId | null {
  if (bubble.characterId) return bubble.characterId;
  const label = bubble.speaker.toLowerCase();
  if (label.includes('aarav')) return 'aarav';
  if (label.includes('sen')) return 'prof-sen';
  if (label.includes('rao')) return 'dean-rao';
  if (label.includes('maya')) return 'maya';
  if (label.includes('karan')) return 'karan';
  if (label.includes('rohan')) return 'rohan';
  return null;
}

function clampDelta(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

export const MangaSceneStage: React.FC<MangaSceneStageProps> = ({
  audience,
  outgoingSlide,
  incomingSlide,
  lifecycle,
  direction,
  reducedMotion,
  onTransitionStarted,
  onTransitionComplete,
  onOpenInquiry,
  onSwitchPresentation,
  onRestart,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const bgIncomingRef = useRef<HTMLDivElement | null>(null);
  const bgOutgoingRef = useRef<HTMLDivElement | null>(null);
  const transitionOverlayRef = useRef<HTMLDivElement | null>(null);

  const headerRef = useRef<HTMLDivElement | null>(null);
  const productIncomingRef = useRef<HTMLDivElement | null>(null);
  const productOutgoingRef = useRef<HTMLDivElement | null>(null);
  const dialoguesRef = useRef<HTMLDivElement | null>(null);
  const narrationRef = useRef<HTMLDivElement | null>(null);

  const charRefs = useRef<Partial<Record<CharacterId, HTMLDivElement | null>>>({});
  const objRefs = useRef<Partial<Record<ObjectId, HTMLDivElement | null>>>({});

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const callbacksRef = useRef({ onTransitionStarted, onTransitionComplete });

  useEffect(() => {
    callbacksRef.current = { onTransitionStarted, onTransitionComplete };
  }, [onTransitionStarted, onTransitionComplete]);

  const castIds = audience === 'colleges' ? COLLEGE_CAST : ORG_CAST;

  // Plan element roles between outgoingSlide -> incomingSlide
  const plan = planSlideTransition(
    outgoingSlide,
    incomingSlide,
    castIds,
    ALL_OBJECTS,
    direction
  );

  const charPlanMap = new Map(plan.characters.map((c) => [c.id, c]));
  const objPlanMap = new Map(plan.objects.map((o) => [o.id, o]));

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)').matches : false
  );
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 1280,
    height: 720,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mql = window.matchMedia('(max-width: 640px)');
    const onChange = () => setIsMobileViewport(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [turnState, setTurnState] = useState<{
    slideId: string;
    revealedCount: number;
    activeSpeakerId: CharacterId | null;
  }>({
    slideId: incomingSlide.id,
    revealedCount: 1,
    activeSpeakerId: null,
  });
  const nextTurnTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (nextTurnTimerRef.current !== null) {
        window.clearTimeout(nextTurnTimerRef.current);
        nextTurnTimerRef.current = null;
      }
    };
  }, [incomingSlide.id, lifecycle]);

  const currentTurn = useMemo(
    () =>
      turnState.slideId === incomingSlide.id
        ? turnState
        : { slideId: incomingSlide.id, revealedCount: 1, activeSpeakerId: null },
    [turnState, incomingSlide.id]
  );

  const handleTypingStart = useCallback(
    (bubble: DialogueBubbleConfig) => {
      const speakerId = resolveBubbleCharacterId(bubble);
      setTurnState((prev) => ({
        slideId: incomingSlide.id,
        revealedCount: prev.slideId === incomingSlide.id ? prev.revealedCount : 1,
        activeSpeakerId: speakerId,
      }));
    },
    [incomingSlide.id]
  );

  const handleTypingComplete = useCallback(
    (bubble: DialogueBubbleConfig) => {
      const idx = incomingSlide.dialogues.findIndex((d) => d.id === bubble.id);
      if (idx === -1) return;
      if (nextTurnTimerRef.current !== null) {
        window.clearTimeout(nextTurnTimerRef.current);
      }
      const nextPauseMs = reducedMotion ? 30 : 220;
      nextTurnTimerRef.current = window.setTimeout(() => {
        setTurnState((prev) => {
          const baseCount = prev.slideId === incomingSlide.id ? prev.revealedCount : 1;
          const nextCount = Math.max(baseCount, idx + 2);
          const hasNext = idx + 1 < incomingSlide.dialogues.length;
          return {
            slideId: incomingSlide.id,
            revealedCount: nextCount,
            activeSpeakerId: hasNext ? prev.activeSpeakerId : null,
          };
        });
      }, nextPauseMs);
    },
    [incomingSlide.dialogues, incomingSlide.id, reducedMotion]
  );

  const getShrinkOffsetForBubble = useCallback(
    (bubble: DialogueBubbleConfig, slide: SlideConfig) => {
      const charId = resolveBubbleCharacterId(bubble);
      const speakerChar = charId ? slide.characters.find((c) => c.id === charId) : undefined;
      if (!speakerChar) return undefined;
      return {
        x: clampDelta(((speakerChar.x + 5 - bubble.x) / 100) * stageSize.width, 135),
        y: clampDelta(((speakerChar.y + 8 - bubble.y) / 100) * stageSize.height, 115),
      };
    },
    [stageSize.height, stageSize.width]
  );

  const isTransitioning = lifecycle === 'PREPARING' || lifecycle === 'TRANSITIONING';

  const renderedDialogues = useMemo(() => {
    const items: Array<{
      slide: SlideConfig;
      bubble: DialogueBubbleConfig;
      isOutgoing: boolean;
      idx: number;
    }> = [];
    if (isTransitioning && outgoingSlide) {
      outgoingSlide.dialogues.forEach((bubble, idx) => {
        items.push({ slide: outgoingSlide, bubble, isOutgoing: true, idx });
      });
    }
    incomingSlide.dialogues.forEach((bubble, idx) => {
      items.push({ slide: incomingSlide, bubble, isOutgoing: false, idx });
    });
    return items;
  }, [incomingSlide, isTransitioning, outgoingSlide]);

  // Keep refs initialized with center anchor before first GSAP tween
  useLayoutEffect(() => {
    castIds.forEach((id) => {
      const el = charRefs.current[id];
      if (el) gsap.set(el, { xPercent: -50, yPercent: -50 });
    });
    ALL_OBJECTS.forEach((id) => {
      const el = objRefs.current[id];
      if (el) gsap.set(el, { xPercent: -50, yPercent: -50 });
    });
  }, [castIds]);

  // Execute coordinated PREPARING -> TRANSITIONING -> ACTIVATING lifecycle
  useLayoutEffect(() => {
    if (lifecycle !== 'PREPARING') return;

    // Kill any in-flight timeline WITHOUT reverting settled positions
    if (masterTlRef.current) {
      masterTlRef.current.kill();
      masterTlRef.current = null;
    }

    const stageRect = stageRef.current?.getBoundingClientRect();
    const viewport: ViewportBounds = {
      width: stageRect?.width || (typeof window !== 'undefined' ? window.innerWidth : 1280),
      height: stageRect?.height || (typeof window !== 'undefined' ? window.innerHeight : 720),
    };

    const dur = (val: number) => (reducedMotion ? 0.01 : val);
    const activePlan = planSlideTransition(
      outgoingSlide,
      incomingSlide,
      castIds,
      ALL_OBJECTS,
      direction
    );

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        callbacksRef.current.onTransitionComplete();
      },
    });
    masterTlRef.current = tl;

    // ------------------------------------------------------------------
    // PHASE 1 (PREPARING): Initialize incoming elements completely off-screen
    // synchronously before paint so zero elements appear inside the viewport!
    // ------------------------------------------------------------------
    activePlan.objects.forEach((item) => {
      const el = objRefs.current[item.id];
      if (!el) return;

      if (item.role === 'entering' && item.toState) {
        const rect = el.getBoundingClientRect();
        const elW = rect.width || 220;
        const elH = rect.height || 160;
        const off = computeOffscreenOffset(
          item.enterFrom,
          item.toState.x,
          item.toState.y,
          elW,
          elH,
          viewport,
          72
        );
        gsap.set(el, {
          left: `${item.toState.x}%`,
          top: `${item.toState.y}%`,
          xPercent: -50,
          yPercent: -50,
          x: off.x,
          y: off.y,
          scale: (item.toState.scale ?? 1) * 0.96,
          rotation: item.enterFrom === 'left' ? -3 : item.enterFrom === 'right' ? 3 : 0,
          opacity: item.toState.opacity ?? 1,
          visibility: 'visible',
        });
      } else if (item.role === 'shared' && item.fromState) {
        gsap.set(el, {
          left: `${item.fromState.x}%`,
          top: `${item.fromState.y}%`,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: item.fromState.scale ?? 1,
          rotation: 0,
          opacity: item.fromState.opacity ?? 1,
          visibility: 'visible',
        });
      } else if (
        (item.role === 'exiting' || item.role === 'transforming-out') &&
        item.fromState
      ) {
        gsap.set(el, {
          left: `${item.fromState.x}%`,
          top: `${item.fromState.y}%`,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: item.fromState.scale ?? 1,
          rotation: 0,
          opacity: item.fromState.opacity ?? 1,
          visibility: 'visible',
        });
      }
    });

    activePlan.characters.forEach((item) => {
      const el = charRefs.current[item.id];
      if (!el) return;

      if (item.role === 'entering' && item.toState) {
        const rect = el.getBoundingClientRect();
        const elW = rect.width || 190;
        const elH = rect.height || 290;
        const off = computeOffscreenOffset(
          item.enterFrom,
          item.toState.x,
          item.toState.y,
          elW,
          elH,
          viewport,
          80
        );
        gsap.set(el, {
          left: `${item.toState.x}%`,
          top: `${item.toState.y}%`,
          xPercent: -50,
          yPercent: -50,
          x: off.x,
          y: off.y,
          scale: item.toState.scale ?? 1,
          rotation: item.enterFrom === 'left' ? 3 : item.enterFrom === 'right' ? -3 : 0,
          opacity: item.toState.opacity ?? 1,
          visibility: 'visible',
        });
      } else if ((item.role === 'shared' || item.role === 'exiting') && item.fromState) {
        gsap.set(el, {
          left: `${item.fromState.x}%`,
          top: `${item.fromState.y}%`,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          scale: item.fromState.scale ?? 1,
          rotation: 0,
          opacity: item.fromState.opacity ?? 1,
          visibility: 'visible',
        });
      }
    });

    // Background preparation for cross-environment transitions
    if (bgIncomingRef.current) {
      if (!activePlan.isSameEnvironment && outgoingSlide && !reducedMotion) {
        const bgStartPct = direction === 'forward' ? 100 : -100;
        if (incomingSlide.transitionIn === 'gold-shutter') {
          gsap.set(bgIncomingRef.current, { opacity: 0, scale: 1.06, xPercent: 0 });
        } else {
          gsap.set(bgIncomingRef.current, { opacity: 1, xPercent: bgStartPct, scale: 1 });
        }
      } else {
        gsap.set(bgIncomingRef.current, { opacity: 1, xPercent: 0, scale: 1 });
      }
    }

    // Prepare incoming product screen
    if (productIncomingRef.current && !reducedMotion) {
      if (
        activePlan.productTransition === 'transform-from-object' &&
        activePlan.transformSourceObjectId
      ) {
        const srcObj = outgoingSlide?.objects.find(
          (o) => o.id === activePlan.transformSourceObjectId
        );
        const dx = srcObj ? ((srcObj.x - 50) / 100) * viewport.width : 0;
        const dy = srcObj ? ((srcObj.y - 50) / 100) * viewport.height : 80;
        gsap.set(productIncomingRef.current, {
          x: dx,
          y: dy,
          scale: 0.22,
          opacity: 0,
        });
      } else if (activePlan.productTransition === 'morph') {
        gsap.set(productIncomingRef.current, {
          x: direction === 'forward' ? 60 : -60,
          y: 0,
          scale: 0.96,
          opacity: 0,
        });
      } else {
        gsap.set(productIncomingRef.current, {
          x: 0,
          y: viewport.height * 0.45,
          scale: 0.88,
          opacity: 0,
        });
      }
    }

    // Prepare incoming text layers
    if (headerRef.current && !reducedMotion) {
      gsap.set(headerRef.current, { opacity: 0, y: -16 });
    }
    if (narrationRef.current && !reducedMotion) {
      gsap.set(narrationRef.current, { opacity: 0, y: 18 });
    }

    // Notify shell that transition is now actively running
    callbacksRef.current.onTransitionStarted();

    // ------------------------------------------------------------------
    // PHASE 2 (TRANSITIONING): Coordinated Multi-Slide Choreography
    // ------------------------------------------------------------------
    const hasExits =
      activePlan.characters.some((c) => c.role === 'exiting') ||
      activePlan.objects.some((o) => o.role === 'exiting' || o.role === 'transforming-out');
    const enterBaseTime = hasExits ? 0.26 : 0.08;

    // A. Outgoing Product UI exits smoothly
    if (productOutgoingRef.current) {
      tl.to(
        productOutgoingRef.current,
        {
          x: activePlan.productTransition === 'morph' ? (direction === 'forward' ? -70 : 70) : 0,
          y: activePlan.productTransition === 'exit' ? viewport.height * 0.35 : 0,
          scale: activePlan.productTransition === 'morph' ? 0.94 : 0.85,
          opacity: 0,
          duration: dur(0.34),
          ease: 'power2.in',
        },
        0
      );
    }

    // B. Outgoing Characters & Objects physically leave or transform
    activePlan.objects.forEach((item, idx) => {
      const el = objRefs.current[item.id];
      if (!el || !item.fromState) return;

      if (item.role === 'exiting') {
        const rect = el.getBoundingClientRect();
        const off = computeOffscreenOffset(
          item.exitTo,
          item.fromState.x,
          item.fromState.y,
          rect.width || 220,
          rect.height || 160,
          viewport,
          72
        );
        tl.to(
          el,
          {
            x: off.x,
            y: off.y,
            rotation: item.exitTo === 'left' ? -4 : item.exitTo === 'right' ? 4 : 0,
            duration: dur(0.48),
            ease: 'power2.in',
          },
          idx * 0.03
        );
      } else if (item.role === 'transforming-out') {
        const dxCenter = ((50 - item.fromState.x) / 100) * viewport.width;
        const dyCenter = ((50 - item.fromState.y) / 100) * viewport.height;
        tl.to(
          el,
          {
            x: dxCenter,
            y: dyCenter,
            scale: (item.fromState.scale ?? 1) * 1.45,
            opacity: 0,
            duration: dur(0.48),
            ease: 'power3.inOut',
          },
          0.04
        );
      }
    });

    activePlan.characters.forEach((item, idx) => {
      const el = charRefs.current[item.id];
      if (!el || !item.fromState) return;

      if (item.role === 'exiting') {
        const rect = el.getBoundingClientRect();
        const off = computeOffscreenOffset(
          item.exitTo,
          item.fromState.x,
          item.fromState.y,
          rect.width || 190,
          rect.height || 290,
          viewport,
          80
        );
        tl.to(
          el,
          {
            x: off.x,
            y: off.y,
            rotation: item.exitTo === 'left' ? -3 : item.exitTo === 'right' ? 3 : 0,
            duration: dur(0.52),
            ease: 'power2.in',
          },
          0.02 + idx * 0.04
        );
      }
    });

    // C. Background Continuity or Coordinated Cross-Environment Reveal
    if (bgIncomingRef.current && !activePlan.isSameEnvironment && outgoingSlide) {
      if (incomingSlide.transitionIn === 'gold-shutter') {
        if (transitionOverlayRef.current && !reducedMotion) {
          tl.fromTo(
            transitionOverlayRef.current,
            { scaleY: 0, opacity: 0.9, transformOrigin: 'center' },
            { scaleY: 1, opacity: 0.95, duration: dur(0.24), ease: 'power2.in' },
            0.14
          ).to(
            transitionOverlayRef.current,
            { scaleY: 0, opacity: 0, duration: dur(0.32), ease: 'expo.out' },
            0.42
          );
        }
        tl.to(
          bgIncomingRef.current,
          { opacity: 1, scale: 1, duration: dur(0.45), ease: 'power2.out' },
          0.32
        );
      } else {
        const bgExitPct = direction === 'forward' ? -25 : 25;
        if (bgOutgoingRef.current) {
          tl.to(
            bgOutgoingRef.current,
            { xPercent: bgExitPct, opacity: 0.35, duration: dur(0.56), ease: 'power3.inOut' },
            0.18
          );
        }
        tl.to(
          bgIncomingRef.current,
          { xPercent: 0, opacity: 1, duration: dur(0.58), ease: 'power3.inOut' },
          0.18
        );
      }
    }

    // D. Camera Framing Pan/Zoom
    if (cameraRef.current) {
      const cam = incomingSlide.camera || { x: 0, y: 0, scale: 1 };
      tl.to(
        cameraRef.current,
        {
          xPercent: cam.x ?? 0,
          yPercent: cam.y ?? 0,
          scale: cam.scale ?? 1,
          duration: dur(activePlan.isSameEnvironment ? 0.9 : 0.72),
          ease: 'power2.inOut',
        },
        enterBaseTime * 0.5
      );
    }

    // E. Shared Elements Evolve Smoothly + Entering Elements Enter From Outside Viewport
    activePlan.objects.forEach((item, idx) => {
      const el = objRefs.current[item.id];
      if (!el || !item.toState) return;

      if (item.role === 'shared') {
        tl.to(
          el,
          {
            left: `${item.toState.x}%`,
            top: `${item.toState.y}%`,
            x: 0,
            y: 0,
            scale: item.toState.scale ?? 1,
            rotation: 0,
            opacity: item.toState.opacity ?? 1,
            duration: dur(0.72),
            ease: 'power2.inOut',
          },
          0.12
        );
      } else if (item.role === 'entering') {
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            scale: item.toState.scale ?? 1,
            rotation: 0,
            opacity: item.toState.opacity ?? 1,
            duration: dur(0.72),
            ease: 'power3.out',
          },
          enterBaseTime + idx * 0.06
        );
      }
    });

    activePlan.characters.forEach((item, idx) => {
      const el = charRefs.current[item.id];
      if (!el || !item.toState) return;

      if (item.role === 'shared') {
        tl.to(
          el,
          {
            left: `${item.toState.x}%`,
            top: `${item.toState.y}%`,
            x: 0,
            y: 0,
            scale: item.toState.scale ?? 1,
            rotation: 0,
            opacity: item.toState.opacity ?? 1,
            duration: dur(0.76),
            ease: 'power2.inOut',
          },
          0.14
        );
      } else if (item.role === 'entering') {
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            scale: item.toState.scale ?? 1,
            rotation: 0,
            opacity: item.toState.opacity ?? 1,
            duration: dur(0.78),
            ease: 'power3.out',
          },
          enterBaseTime + 0.08 + idx * 0.09
        );
      }
    });

    // F. Product Demo Transformation / Entrance
    if (productIncomingRef.current) {
      const uiStart =
        activePlan.productTransition === 'transform-from-object'
          ? 0.3
          : enterBaseTime + 0.22;
      tl.to(
        productIncomingRef.current,
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: dur(0.62),
          ease: activePlan.productTransition === 'transform-from-object' ? 'power3.out' : 'back.out(1.12)',
        },
        uiStart
      );
    }

    // G. Header, Speech Bubbles & Narration Choreography
    if (headerRef.current) {
      tl.to(
        headerRef.current,
        { opacity: 1, y: 0, duration: dur(0.48), ease: 'power2.out' },
        enterBaseTime + 0.1
      );
    }

    if (narrationRef.current) {
      tl.to(
        narrationRef.current,
        { opacity: 1, y: 0, duration: dur(0.46), ease: 'power2.out' },
        enterBaseTime + 0.28
      );
    }
  }, [
    lifecycle,
    outgoingSlide,
    incomingSlide,
    castIds,
    direction,
    reducedMotion,
  ]);

  // Dispose GSAP timeline cleanly on unmount
  useEffect(() => {
    return () => {
      if (masterTlRef.current) {
        masterTlRef.current.kill();
        masterTlRef.current = null;
      }
    };
  }, []);

  const outgoingBgId: BackgroundId | null =
    outgoingSlide && !plan.isSameEnvironment ? outgoingSlide.background : null;

  const hasIncomingDemo = Boolean(incomingSlide.productDemo);
  const demoMode = incomingSlide.productDemo?.mode;
  const showOutgoingDemo =
    isTransitioning &&
    Boolean(outgoingSlide?.productDemo) &&
    plan.productTransition !== 'none';

  return (
    <div
      ref={stageRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#080808',
      }}
    >
      <MangaDefinitions />

      {/* ================================================================ */}
      {/* LAYER 1: DUAL PERSISTENT BACKGROUND + CAMERA CONTINUITY */}
      {/* ================================================================ */}
      <div
        ref={cameraRef}
        style={{
          position: 'absolute',
          inset: '-4%',
          width: '108%',
          height: '108%',
          zIndex: 1,
          willChange: 'transform',
        }}
      >
        {isTransitioning && outgoingBgId && (
          <div
            ref={bgOutgoingRef}
            style={{ position: 'absolute', inset: 0, zIndex: 0, willChange: 'transform, opacity' }}
          >
            <MangaBackground backgroundId={outgoingBgId} />
          </div>
        )}

        <div
          ref={bgIncomingRef}
          style={{ position: 'absolute', inset: 0, zIndex: 1, willChange: 'transform, opacity' }}
        >
          <MangaBackground backgroundId={incomingSlide.background} />
        </div>

        {/* LAYER 3: PERSISTENT OBJECTS */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
          {ALL_OBJECTS.map((objId) => {
            const p = objPlanMap.get(objId);
            const activeState: ObjectState | null =
              p?.toState ?? (isTransitioning ? p?.fromState ?? null : null);
            const isVisibleInDom = Boolean(activeState);

            return (
              <div
                key={objId}
                ref={(node) => {
                  objRefs.current[objId] = node;
                }}
                style={{
                  position: 'absolute',
                  left: `${activeState?.x ?? 50}%`,
                  top: `${activeState?.y ?? 65}%`,
                  width:
                    objId === 'workstation-desk'
                      ? 'clamp(220px, 26vw, 340px)'
                      : 'clamp(140px, 17vw, 230px)',
                  height:
                    objId === 'workstation-desk'
                      ? 'clamp(130px, 16vw, 200px)'
                      : 'clamp(120px, 14vw, 180px)',
                  visibility: isVisibleInDom ? 'visible' : 'hidden',
                  opacity: isVisibleInDom ? undefined : 0,
                  willChange: 'transform, opacity, left, top',
                }}
              >
                <MangaObject id={objId} active={activeState?.active} />
              </div>
            );
          })}
        </div>

        {/* LAYER 2: PERSISTENT CHARACTERS */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none' }}>
          {castIds.map((charId) => {
            const p = charPlanMap.get(charId);
            const activeState: CharacterState | null =
              p?.toState ?? (isTransitioning ? p?.fromState ?? null : null);
            const isVisibleInDom = Boolean(activeState);

            return (
              <div
                key={charId}
                ref={(node) => {
                  charRefs.current[charId] = node;
                }}
                style={{
                  position: 'absolute',
                  left: `${activeState?.x ?? 50}%`,
                  top: `${activeState?.y ?? 58}%`,
                  width: 'clamp(120px, 15vw, 210px)',
                  height: 'clamp(190px, 32vh, 330px)',
                  visibility: isVisibleInDom ? 'visible' : 'hidden',
                  opacity: isVisibleInDom ? undefined : 0,
                  willChange: 'transform, opacity, left, top',
                }}
              >
                <MangaCharacter
                  id={charId}
                  pose={activeState?.pose ?? 'observing'}
                  facing={activeState?.facing ?? 'right'}
                  highlight={activeState?.highlight}
                  isSpeaking={lifecycle === 'IDLE' && currentTurn.activeSpeakerId === charId}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* LAYER 5: MANGA ATMOSPHERIC EFFECTS & SCENE DIMMER */}
      <MangaEffects effects={incomingSlide.effects} />

      {/* LAYER 6A: DESKTOP IN-SCENE SPEECH BUBBLES */}
      <div
        ref={dialoguesRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 9,
          pointerEvents: 'none',
        }}
      >
        {renderedDialogues.map(({ slide, bubble, isOutgoing, idx }) => (
          <div
            key={`${slide.id}:${bubble.id}`}
            className="moto-dialogue-desktop"
            style={{
              position: 'absolute',
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <SpeechBubble
              bubble={bubble}
              active={!isOutgoing && lifecycle === 'IDLE' && idx < currentTurn.revealedCount}
              isDismissing={isOutgoing}
              startDelaySec={!isOutgoing && idx === 0 ? bubble.delay ?? 0.06 : 0.08}
              shrinkTargetOffset={getShrinkOffsetForBubble(bubble, slide)}
              reducedMotion={reducedMotion}
              onTypingStart={!isOutgoing && !isMobileViewport ? handleTypingStart : undefined}
              onTypingComplete={!isOutgoing && !isMobileViewport ? handleTypingComplete : undefined}
            />
          </div>
        ))}
      </div>

      {/* LAYER 4 & 6B: FOREGROUND STORY LAYOUT */}
      <div
        style={{
          position: 'relative',
          zIndex: 12,
          width: '100%',
          height: '100%',
          padding: '58px clamp(16px, 3.5vw, 48px) 68px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <div
          ref={headerRef}
          style={{
            maxWidth: '920px',
            width: '100%',
            margin: '0 auto',
            textAlign: 'center',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '3px 12px',
              background: 'rgba(12, 12, 14, 0.88)',
              border: '1px solid var(--gold-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              letterSpacing: '0.18em',
              color: 'var(--gold-bright)',
              marginBottom: '8px',
              textTransform: 'uppercase',
            }}
          >
            <span>{incomingSlide.actLabel}</span>
            <span style={{ color: 'var(--gold-antique)' }}>//</span>
            <span>SCENE {String(incomingSlide.number).padStart(2, '0')}</span>
          </div>

          <h2
            className="moto-slide-header-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 3.1vw, 2.55rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              color: 'var(--text-ivory)',
              margin: '0 auto 6px',
              textShadow: '0 4px 20px rgba(0,0,0,0.9)',
            }}
          >
            {incomingSlide.accentWord ? (
              <>
                {incomingSlide.title.split(incomingSlide.accentWord)[0]}
                <span className="gold-gradient-text">{incomingSlide.accentWord}</span>
                {incomingSlide.title.split(incomingSlide.accentWord)[1] || ''}
              </>
            ) : (
              incomingSlide.title
            )}
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.8rem, 1.05vw, 0.96rem)',
              color: '#cfcac0',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.45,
              textShadow: '0 2px 12px rgba(0,0,0,0.95)',
            }}
          >
            {incomingSlide.subtitle}
          </p>

          {incomingSlide.stats && incomingSlide.stats.length > 0 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                marginTop: '10px',
              }}
            >
              {incomingSlide.stats.map((st) => (
                <div
                  key={st.label}
                  style={{
                    background: 'rgba(14, 14, 16, 0.9)',
                    border: '1px solid var(--gold-border)',
                    padding: '4px 12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                  }}
                >
                  <span style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>{st.value}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{st.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: demoMode === 'side-panel' ? 'flex-end' : 'center',
            padding: '10px 0',
            minHeight: 0,
          }}
        >
          {showOutgoingDemo && outgoingSlide?.productDemo && (
            <div
              ref={productOutgoingRef}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent:
                  outgoingSlide.productDemo.mode === 'side-panel' ? 'flex-end' : 'center',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  width:
                    outgoingSlide.productDemo.mode === 'zoomed-focus'
                      ? 'min(900px, 94%)'
                      : outgoingSlide.productDemo.mode === 'side-panel'
                        ? 'min(540px, 94%)'
                        : 'min(740px, 94%)',
                  maxHeight: '100%',
                }}
              >
                <ProductScreen demo={outgoingSlide.productDemo} />
              </div>
            </div>
          )}

          {hasIncomingDemo && incomingSlide.productDemo && (
            <div
              ref={productIncomingRef}
              style={{
                position: 'relative',
                zIndex: 2,
                width:
                  demoMode === 'zoomed-focus'
                    ? 'min(900px, 94%)'
                    : demoMode === 'side-panel'
                      ? 'min(540px, 94%)'
                      : 'min(740px, 94%)',
                maxHeight: '100%',
                display: 'flex',
                alignItems: 'center',
                pointerEvents: 'auto',
              }}
            >
              <ProductScreen demo={incomingSlide.productDemo} />
            </div>
          )}

          {incomingSlide.isClosingSlide && incomingSlide.ctaConfig && (
            <div
              ref={productIncomingRef}
              data-presentation-interactive="true"
              className="comic-frame comic-corner-accents"
              style={{
                position: 'relative',
                zIndex: 2,
                width: 'min(680px, 94%)',
                background: 'rgba(10, 10, 12, 0.94)',
                border: '1px solid var(--gold-border-bright)',
                padding: 'clamp(20px, 3vw, 34px)',
                textAlign: 'center',
                boxShadow: '0 24px 70px rgba(0,0,0,0.92), 0 0 40px rgba(212,175,55,0.2)',
                pointerEvents: 'auto',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <ArtifuraSymbol style={{ height: '38px', width: 'auto' }} />
                <span
                  className="wordmark-shine"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    display: 'inline-flex',
                    alignItems: 'baseline',
                  }}
                >
                  RTIFUR
                  <ArtifuraLambdaGlyph style={{ height: '0.88em', width: 'auto' }} />
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--gold-bright)',
                    border: '1px solid var(--gold-border)',
                    background: 'rgba(212, 175, 55, 0.14)',
                    padding: '3px 8px',
                    letterSpacing: '0.14em',
                  }}
                >
                  APEX LMS
                </span>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.02rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginBottom: '8px',
                }}
              >
                {audience === 'colleges'
                  ? "Let's discuss how APEX LMS can work for your institution."
                  : "Let's explore APEX LMS together."}
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.92rem',
                  color: 'var(--text-muted)',
                  marginBottom: '20px',
                  lineHeight: 1.55,
                }}
              >
                {incomingSlide.narration?.text}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  onClick={() => onOpenInquiry?.(incomingSlide.ctaConfig!.primaryType)}
                  className="btn-gold-primary gold-sweep-active"
                  style={{ padding: '11px 22px', fontSize: '0.78rem' }}
                >
                  <Sparkles size={14} />
                  <span>{incomingSlide.ctaConfig.primaryLabel}</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchPresentation?.(incomingSlide.ctaConfig!.secondaryRoute)}
                  className="btn-gold-secondary"
                  style={{ padding: '11px 18px', fontSize: '0.76rem' }}
                >
                  <span>{incomingSlide.ctaConfig.secondaryLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={onRestart}
                  className="btn-gold-secondary"
                  style={{ padding: '11px 14px', fontSize: '0.76rem' }}
                  title="Replay from Slide 1"
                >
                  <RotateCcw size={14} />
                  <span>REPLAY</span>
                </button>
              </div>

              <div
                style={{
                  marginTop: '16px',
                  paddingTop: '12px',
                  borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                }}
              >
                {audience === 'colleges' ? (
                  <>
                    ARTIFURA · APEX LMS · College Enquiries:{' '}
                    <a
                      href="mailto:contact@artifura.com"
                      style={{ color: 'var(--gold-bright)', textDecoration: 'none' }}
                    >
                      contact@artifura.com
                    </a>
                  </>
                ) : (
                  <>
                    ARTIFURA · Employer Enquiries:{' '}
                    <a
                      href="mailto:partnerships@artifura.com"
                      style={{ color: 'var(--gold-bright)', textDecoration: 'none' }}
                    >
                      partnerships@artifura.com
                    </a>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div
          ref={narrationRef}
          style={{
            maxWidth: '920px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            pointerEvents: 'auto',
          }}
        >
          {incomingSlide.dialogues.length > 0 && (
            <div
              className="moto-dialogue-mobile-strip"
              style={{
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {incomingSlide.dialogues.slice(0, currentTurn.revealedCount).slice(-1).map((b) => (
                <SpeechBubble
                  key={`mobile:${incomingSlide.id}:${b.id}`}
                  bubble={b}
                  compact={true}
                  active={lifecycle === 'IDLE'}
                  isDismissing={isTransitioning}
                  reducedMotion={reducedMotion}
                  onTypingStart={isMobileViewport ? handleTypingStart : undefined}
                  onTypingComplete={isMobileViewport ? handleTypingComplete : undefined}
                />
              ))}
            </div>
          )}

          {!incomingSlide.isClosingSlide && incomingSlide.narration && (
            <div
              className="comic-caption-box"
              style={{
                background: 'rgba(10, 10, 12, 0.92)',
                backdropFilter: 'blur(10px)',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ flex: 1, minWidth: '240px' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--gold-bright)',
                    letterSpacing: '0.18em',
                    marginBottom: '2px',
                  }}
                >
                  {incomingSlide.narration.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.84rem',
                    color: 'var(--text-ivory)',
                    lineHeight: 1.4,
                  }}
                >
                  {incomingSlide.narration.text}
                </div>
              </div>

              {incomingSlide.keyPoints && incomingSlide.keyPoints.length > 0 && (
                <div
                  className="moto-key-points-desktop"
                  style={{
                    display: 'flex',
                    gap: '6px',
                    flexWrap: 'wrap',
                    maxWidth: '340px',
                    justifyContent: 'flex-end',
                  }}
                >
                  {incomingSlide.keyPoints.map((kp) => (
                    <span
                      key={kp}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.6rem',
                        color: 'var(--gold-bright)',
                        background: 'rgba(212, 175, 55, 0.1)',
                        border: '1px solid var(--gold-border)',
                        padding: '3px 8px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ▸ {kp}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* GOLD SHUTTER TRANSITION OVERLAY */}
      <div
        ref={transitionOverlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 30,
          pointerEvents: 'none',
          opacity: 0,
          background: 'linear-gradient(180deg, #080808 0%, #241c09 50%, #080808 100%)',
          borderTop: '2px solid var(--gold-bright)',
          borderBottom: '2px solid var(--gold-bright)',
        }}
        aria-hidden="true"
      />
    </div>
  );
};
