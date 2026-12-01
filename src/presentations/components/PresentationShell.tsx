import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  X,
} from 'lucide-react';
import type { LifecyclePhase, PresentationConfig } from '../types';
import { audioController } from '../engine/AudioController';
import { useNavigationController } from '../engine/useNavigationController';
import { MangaSceneStage } from './MangaSceneStage';
import { ArtifuraSymbol, ArtifuraLambdaGlyph } from '../../components/ArtifuraIntro';
import '../styles/presentation.css';

interface PresentationShellProps {
  config: PresentationConfig;
  onExit: () => void;
  onSwitchPresentation: (route: 'for-colleges' | 'for-orgs') => void;
  onOpenInquiry: (type: 'college' | 'business' | 'startup' | 'enterprise') => void;
}

const HUD_IDLE_TIMEOUT_MS = 3200;

export const PresentationShell: React.FC<PresentationShellProps> = ({
  config,
  onExit,
  onSwitchPresentation,
  onOpenInquiry,
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const idleTimerRef = useRef<number | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [settledIndex, setSettledIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const [hasEnteredInitial, setHasEnteredInitial] = useState(false);
  const [lifecycle, setLifecycle] = useState<LifecyclePhase>('IDLE');
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hudActive, setHudActive] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const totalSlides = config.slides.length;
  const activeDisplayIndex = targetIndex !== null ? targetIndex : settledIndex;
  const outgoingSlide = hasEnteredInitial ? config.slides[settledIndex] ?? null : null;
  const incomingSlide =
    targetIndex !== null
      ? config.slides[targetIndex] || config.slides[0]
      : config.slides[settledIndex] || config.slides[0];

  const isLocked = lifecycle !== 'IDLE';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      audioController.dispose();
    };
  }, []);

  const bumpHudActivity = useCallback(() => {
    setHudActive(true);
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setHudActive(false);
    }, HUD_IDLE_TIMEOUT_MS);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const onMove = () => bumpHudActivity();
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [hasStarted, bumpHudActivity]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (lifecycle !== 'IDLE') return;
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === settledIndex && hasEnteredInitial) return;

      const navDir: 'forward' | 'backward' = clamped >= settledIndex ? 'forward' : 'backward';
      setDirection(navDir);
      setTargetIndex(clamped);
      setLifecycle('PREPARING');
      bumpHudActivity();

      const nextCfg = config.slides[clamped];
      if (nextCfg) {
        audioController.playCue(nextCfg.soundCue);
      }
    },
    [lifecycle, totalSlides, settledIndex, hasEnteredInitial, bumpHudActivity, config.slides]
  );

  const handleTransitionStarted = useCallback(() => {
    setLifecycle('TRANSITIONING');
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setLifecycle('ACTIVATING');
    setHasEnteredInitial(true);
    setSettledIndex((prev) => (targetIndex !== null ? targetIndex : prev));
    setTargetIndex(null);
    requestAnimationFrame(() => {
      setLifecycle('IDLE');
    });
  }, [targetIndex]);

  const handleNext = useCallback(() => {
    if (settledIndex < totalSlides - 1) {
      goToSlide(settledIndex + 1);
    }
  }, [settledIndex, totalSlides, goToSlide]);

  const handlePrev = useCallback(() => {
    if (settledIndex > 0) {
      goToSlide(settledIndex - 1);
    }
  }, [settledIndex, goToSlide]);

  const handleFirst = useCallback(() => goToSlide(0), [goToSlide]);
  const handleLast = useCallback(() => goToSlide(totalSlides - 1), [goToSlide, totalSlides]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const el = rootRef.current || document.documentElement;
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen rejected or unsupported — continue cleanly in viewport-filling layout
    }
  }, []);

  const handleStartPresentation = async () => {
    try {
      const el = rootRef.current || document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback gracefully to 100vw x 100dvh viewport layout
    }

    audioController.init();
    if (!isMuted) {
      audioController.playCue('intro');
      audioController.startAmbience();
    }

    setSettledIndex(0);
    setTargetIndex(0);
    setHasEnteredInitial(false);
    setDirection('forward');
    setLifecycle('PREPARING');
    setHasStarted(true);
    bumpHudActivity();
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioController.setMuted(nextMuted);
    if (!nextMuted && hasStarted) {
      audioController.init();
      audioController.startAmbience();
      audioController.playCue('panel');
    }
  };

  const handleExit = async () => {
    audioController.stopAmbience();
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
    onExit();
  };

  useNavigationController({
    enabled: hasStarted,
    isLocked,
    onNext: handleNext,
    onPrev: handlePrev,
    onFirst: handleFirst,
    onLast: handleLast,
    onUserActivity: bumpHudActivity,
  });

  const progressPct = ((activeDisplayIndex + 1) / totalSlides) * 100;

  return (
    <div ref={rootRef} className="moto-presentation-root">
      {!hasStarted ? (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'radial-gradient(ellipse at 50% 40%, #151209 0%, #080808 75%)',
          }}
        >
          <div
            className="manga-screentone-grid"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.75 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '16px',
              border: '1px solid rgba(212, 175, 55, 0.22)',
              clipPath: 'var(--panel-bevel)',
              pointerEvents: 'none',
            }}
          />

          <button
            type="button"
            onClick={handleExit}
            style={{
              position: 'absolute',
              top: '28px',
              right: '28px',
              zIndex: 20,
              background: 'rgba(18, 18, 20, 0.85)',
              border: '1px solid var(--gold-border)',
              color: 'var(--text-muted)',
              padding: '7px 13px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.12em',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <X size={13} />
            <span>EXIT TO SITE</span>
          </button>

          <div
            className="comic-frame comic-corner-accents"
            style={{
              position: 'relative',
              zIndex: 10,
              width: 'min(760px, 95%)',
              background: 'rgba(13, 13, 15, 0.92)',
              border: '1px solid var(--gold-border-bright)',
              padding: 'clamp(28px, 4.5vw, 52px)',
              textAlign: 'center',
              boxShadow: '0 30px 80px rgba(0,0,0,0.95), 0 0 50px rgba(212,175,55,0.16)',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <ArtifuraSymbol style={{ height: '30px', width: 'auto' }} />
              <span
                className="wordmark-shine"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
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
                  fontSize: '0.68rem',
                  color: 'var(--gold-bright)',
                  background: 'rgba(212, 175, 55, 0.14)',
                  border: '1px solid var(--gold-border)',
                  padding: '2px 8px',
                  letterSpacing: '0.15em',
                }}
              >
                APEX LMS
              </span>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--gold-bright)',
                letterSpacing: '0.2em',
                marginBottom: '10px',
                textTransform: 'uppercase',
              }}
            >
              {config.brandTag} · {totalSlides} INTERACTIVE SCENES
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 4.2vw, 3.1rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                textTransform: 'uppercase',
                color: 'var(--text-ivory)',
                marginBottom: '12px',
              }}
            >
              {config.title}
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9rem, 1.25vw, 1.05rem)',
                color: 'var(--text-muted)',
                maxWidth: '580px',
                margin: '0 auto 22px',
                lineHeight: 1.6,
              }}
            >
              {config.introSummary}
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '28px',
              }}
            >
              {config.audienceBadges.map((b) => (
                <span
                  key={b}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.64rem',
                    color: 'var(--gold-bright)',
                    background: 'rgba(212, 175, 55, 0.08)',
                    border: '1px solid var(--gold-border)',
                    padding: '4px 10px',
                    letterSpacing: '0.1em',
                  }}
                >
                  {b}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleStartPresentation}
                className="btn-gold-primary gold-sweep-active"
                style={{ padding: '14px 30px', fontSize: '0.86rem' }}
              >
                <Play size={16} fill="#080808" />
                <span>START PRESENTATION</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                className="btn-gold-secondary"
                style={{ padding: '13px 18px', fontSize: '0.76rem' }}
              >
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                <span>{isMuted ? 'AUDIO MUTED' : 'SOUND ON'}</span>
              </button>
            </div>

            <div
              style={{
                marginTop: '22px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.64rem',
                color: 'var(--text-dim)',
                letterSpacing: '0.12em',
              }}
            >
              CONTROLS: ← / → KEYS · SPACE · MOUSE WHEEL · SWIPE · ESC TO EXIT FULLSCREEN
            </div>
          </div>
        </div>
      ) : (
        <>
          <div style={{ position: 'relative', flex: 1, width: '100%', height: '100%', overflow: 'hidden' }}>
            <MangaSceneStage
              audience={config.id}
              outgoingSlide={outgoingSlide}
              incomingSlide={incomingSlide}
              lifecycle={lifecycle}
              direction={direction}
              reducedMotion={reducedMotion}
              onTransitionStarted={handleTransitionStarted}
              onTransitionComplete={handleTransitionComplete}
              onOpenInquiry={onOpenInquiry}
              onSwitchPresentation={onSwitchPresentation}
              onRestart={() => goToSlide(0)}
            />
          </div>

          <div
            className={`presentation-hud-bar ${hudActive ? '' : 'hud-hidden'}`}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 40,
              padding: '12px clamp(14px, 2.5vw, 28px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(10, 10, 12, 0.82)',
                border: '1px solid var(--gold-border)',
                padding: '5px 12px',
                backdropFilter: 'blur(8px)',
                pointerEvents: 'auto',
              }}
            >
              <ArtifuraSymbol style={{ height: '18px', width: 'auto' }} glow={false} />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  color: 'var(--text-ivory)',
                }}
              >
                ARTIFURA{' '}
                <span style={{ color: 'var(--gold-bright)' }}>
                  // APEX LMS
                </span>
              </span>
              <span
                className="moto-hud-hint-text"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  color: 'var(--text-muted)',
                  borderLeft: '1px solid rgba(255,255,255,0.12)',
                  paddingLeft: '8px',
                }}
              >
                {config.id === 'colleges' ? 'FOR COLLEGES' : 'FOR ORGANIZATIONS'}
              </span>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                pointerEvents: 'auto',
              }}
            >
              <div
                style={{
                  background: 'rgba(10, 10, 12, 0.85)',
                  border: '1px solid var(--gold-border)',
                  padding: '5px 11px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--gold-bright)',
                  letterSpacing: '0.12em',
                }}
                aria-live="polite"
              >
                {String(activeDisplayIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </div>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                title={isMuted ? 'Unmute audio' : 'Mute audio'}
                style={{
                  width: '30px',
                  height: '30px',
                  background: 'rgba(10, 10, 12, 0.85)',
                  border: '1px solid var(--gold-border)',
                  color: isMuted ? 'var(--text-muted)' : 'var(--gold-bright)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                style={{
                  width: '30px',
                  height: '30px',
                  background: 'rgba(10, 10, 12, 0.85)',
                  border: '1px solid var(--gold-border)',
                  color: 'var(--gold-bright)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
              </button>

              <button
                type="button"
                onClick={handleExit}
                aria-label="Exit presentation"
                title="Exit presentation"
                style={{
                  height: '30px',
                  padding: '0 10px',
                  background: 'rgba(10, 10, 12, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.1em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                }}
              >
                <X size={13} />
                <span className="moto-hud-hint-text">EXIT</span>
              </button>
            </div>
          </div>

          <div
            className={`presentation-hud-bar ${hudActive ? '' : 'hud-hidden'}`}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 40,
              padding: '10px clamp(14px, 2.5vw, 28px) 12px',
              background: 'linear-gradient(180deg, transparent 0%, rgba(6, 6, 8, 0.92) 60%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                pointerEvents: 'auto',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
                {config.slides.map((s, idx) => {
                  const isActive = idx === activeDisplayIndex;
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => goToSlide(idx)}
                      disabled={isLocked}
                      aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                      title={`${String(idx + 1).padStart(2, '0')} · ${s.title}`}
                      style={{
                        width: isActive ? '22px' : '8px',
                        height: '6px',
                        borderRadius: '3px',
                        border: 'none',
                        padding: 0,
                        cursor: isLocked ? 'wait' : 'pointer',
                        background: isActive ? 'var(--gold-bright)' : 'rgba(212, 175, 55, 0.3)',
                        boxShadow: isActive ? '0 0 10px rgba(245, 215, 110, 0.8)' : 'none',
                        transition: 'all 0.25s ease',
                      }}
                    />
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  className="moto-hud-hint-text"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    color: 'var(--text-dim)',
                    letterSpacing: '0.1em',
                    marginRight: '4px',
                  }}
                >
                  ← PREV / NEXT →
                </span>

                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={activeDisplayIndex === 0 || isLocked}
                  aria-label="Previous slide"
                  style={{
                    height: '32px',
                    padding: '0 12px',
                    background: 'rgba(14, 14, 16, 0.9)',
                    border: '1px solid var(--gold-border)',
                    color: activeDisplayIndex === 0 ? '#555' : 'var(--gold-bright)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: activeDisplayIndex === 0 || isLocked ? 'not-allowed' : 'pointer',
                  }}
                >
                  <ChevronLeft size={14} />
                  <span>PREV</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={activeDisplayIndex === totalSlides - 1 || isLocked}
                  aria-label="Next slide"
                  style={{
                    height: '32px',
                    padding: '0 14px',
                    background:
                      activeDisplayIndex === totalSlides - 1
                        ? 'rgba(14, 14, 16, 0.9)'
                        : 'var(--gold-gradient)',
                    border:
                      activeDisplayIndex === totalSlides - 1
                        ? '1px solid var(--gold-border)'
                        : 'none',
                    color: activeDisplayIndex === totalSlides - 1 ? '#555' : '#080808',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor:
                      activeDisplayIndex === totalSlides - 1 || isLocked
                        ? 'not-allowed'
                        : 'pointer',
                  }}
                >
                  <span>NEXT</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: '2px',
                background: 'rgba(255, 255, 255, 0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  height: '100%',
                  background: 'var(--gold-gradient)',
                  boxShadow: '0 0 10px rgba(245, 215, 110, 0.75)',
                  transition: 'width 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
