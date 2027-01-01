import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Locale, SiteContent } from '../../types/content';
import { buildPath } from '../../lib/router';
import { t } from '../../data/demoContent';
import { CITY_COUNTRY_LABELS, getUiCopy } from '../../data/uiCopy';

const TOTAL_FRAMES = 80;
const LAST_FRAME_INDEX = TOTAL_FRAMES - 1;
const REVEAL_THRESHOLD = 0.94;
const COMPLETE_THRESHOLD = 0.975;

function getFrameUrl(index: number, isMobile: boolean): string {
  const num = String(index + 1).padStart(4, '0');
  return isMobile
    ? `/hero-frames/mobile/frame_${num}.webp`
    : `/hero-frames/frame_${num}.webp`;
}

function buildPriorityOrder(): number[] {
  const order: number[] = [];
  const seen = new Set<number>();
  const add = (i: number) => {
    if (i >= 0 && i < TOTAL_FRAMES && !seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };

  // Start and end frames first for instant opening & clean fallback
  add(0);
  add(LAST_FRAME_INDEX);
  // Evenly spaced keyframes next so early scrubbing feels smooth
  for (let i = 8; i < TOTAL_FRAMES; i += 8) add(i);
  for (let i = 4; i < TOTAL_FRAMES; i += 8) add(i);
  // Fill in every remaining frame
  for (let i = 0; i < TOTAL_FRAMES; i++) add(i);

  return order;
}

interface HomeHeroProps {
  content: SiteContent;
  locale: Locale;
  onNavigate: (to: string) => void;
  onListenFeatured: () => void;
  onAnimationCompleteChange?: (isComplete: boolean) => void;
}

export function HomeHero({
  content,
  locale,
  onNavigate,
  onListenFeatured,
  onAnimationCompleteChange,
}: HomeHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>(
    Array.from({ length: TOTAL_FRAMES }, () => null),
  );
  const loadedRef = useRef<boolean[]>(Array.from({ length: TOTAL_FRAMES }, () => false));
  const currentFrameRef = useRef<number>(0);
  const targetProgressRef = useRef<number>(0);
  const smoothProgressRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);
  const lastCompleteStateRef = useRef<boolean | null>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false,
  );
  const [contentVisible, setContentVisible] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [firstFrameReady, setFirstFrameReady] = useState<boolean>(false);

  // Track responsive breakpoint for mobile vs desktop WebP frame sequences
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Helper: find nearest loaded frame so the canvas never flashes blank
  const findNearestLoaded = (desired: number): HTMLImageElement | null => {
    if (loadedRef.current[desired] && framesRef.current[desired]) {
      return framesRef.current[desired];
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = desired - offset;
      if (prev >= 0 && loadedRef.current[prev] && framesRef.current[prev]) {
        return framesRef.current[prev];
      }
      const next = desired + offset;
      if (next < TOTAL_FRAMES && loadedRef.current[next] && framesRef.current[next]) {
        return framesRef.current[next];
      }
    }
    return null;
  };

  // Draw an image cleanly with CSS object-fit: cover math onto the DPR-scaled canvas
  const drawFrame = (frameIndex: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const clamped = Math.max(0, Math.min(LAST_FRAME_INDEX, Math.round(frameIndex)));
    if (!force && clamped === lastDrawnFrameRef.current) return;

    const img = findNearestLoaded(clamped);
    if (!img || !img.naturalWidth || !img.naturalHeight) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawW = width;
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawH = height;
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = clamped;
  };

  // Progressive image sequence preloader with bounded concurrency
  useEffect(() => {
    let cancelled = false;
    framesRef.current = Array.from({ length: TOTAL_FRAMES }, () => null);
    loadedRef.current = Array.from({ length: TOTAL_FRAMES }, () => false);
    lastDrawnFrameRef.current = -1;

    const queue = buildPriorityOrder();
    let pointer = 0;
    const concurrency = isMobile ? 4 : 6;

    const loadNext = () => {
      if (cancelled || pointer >= queue.length) return;
      const idx = queue[pointer++];
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(idx, isMobile);

      const handleReady = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        loadedRef.current[idx] = true;
        if (idx === 0) {
          setFirstFrameReady(true);
        }
        // Redraw immediately if we were waiting on this or a nearby frame
        const targetIdx = Math.round(currentFrameRef.current);
        if (
          lastDrawnFrameRef.current === -1 ||
          Math.abs(idx - targetIdx) <= Math.abs(lastDrawnFrameRef.current - targetIdx)
        ) {
          drawFrame(targetIdx, true);
        }
        loadNext();
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(handleReady).catch(handleReady);
        } else {
          handleReady();
        }
      };
      img.onerror = () => {
        loadNext();
      };
    };

    for (let i = 0; i < concurrency; i++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [isMobile]);

  // Scroll-driven frame synchronization + reduced motion fallback
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const emitComplete = (complete: boolean) => {
      if (lastCompleteStateRef.current !== complete) {
        lastCompleteStateRef.current = complete;
        onAnimationCompleteChange?.(complete);
      }
    };

    const measureProgress = (): number => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      return Math.max(0, Math.min(1, raw));
    };

    if (prefersReducedMotion) {
      targetProgressRef.current = 1;
      smoothProgressRef.current = 1;
      currentFrameRef.current = LAST_FRAME_INDEX;
      setScrollProgress(1);
      setContentVisible(true);
      emitComplete(true);
      drawFrame(LAST_FRAME_INDEX, true);
      return;
    }

    let lastRoundedUiProgress = -1;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0005) {
        smoothProgressRef.current = current + diff * 0.18;
      } else {
        smoothProgressRef.current = target;
      }

      const p = smoothProgressRef.current;
      const frameIdx = p * LAST_FRAME_INDEX;
      currentFrameRef.current = frameIdx;
      drawFrame(frameIdx);

      // Update React UI state cleanly only when meaningfully changed
      const quantized = Math.round(p * 200) / 200;
      if (quantized !== lastRoundedUiProgress) {
        lastRoundedUiProgress = quantized;
        setScrollProgress(p);
      }

      const showContent = p >= REVEAL_THRESHOLD;
      setContentVisible((prev) => (prev === showContent ? prev : showContent));

      // Header stays transparent until the last frame finishes, then stays solid
      const rect = containerRef.current?.getBoundingClientRect();
      const scrolledPastHero = rect ? rect.bottom <= window.innerHeight + 2 : false;
      emitComplete(target >= COMPLETE_THRESHOLD || scrolledPastHero);

      if (Math.abs(target - smoothProgressRef.current) > 0.0005) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const schedule = () => {
      targetProgressRef.current = measureProgress();
      // Check header transition immediately for crisp responsiveness
      const rect = containerRef.current?.getBoundingClientRect();
      const scrolledPastHero = rect ? rect.bottom <= window.innerHeight + 2 : false;
      emitComplete(targetProgressRef.current >= COMPLETE_THRESHOLD || scrolledPastHero);

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      lastDrawnFrameRef.current = -1;
      drawFrame(currentFrameRef.current, true);
      schedule();
    };

    // Initialize state accurately on mount (e.g. if navigating back mid-page)
    const initial = measureProgress();
    targetProgressRef.current = initial;
    smoothProgressRef.current = initial;
    currentFrameRef.current = initial * LAST_FRAME_INDEX;
    setScrollProgress(initial);
    setContentVisible(initial >= REVEAL_THRESHOLD);
    const initialRect = containerRef.current?.getBoundingClientRect();
    const initialPast = initialRect ? initialRect.bottom <= window.innerHeight + 2 : false;
    emitComplete(initial >= COMPLETE_THRESHOLD || initialPast);
    drawFrame(currentFrameRef.current, true);

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [onAnimationCompleteChange]);

  const ui = getUiCopy(locale);
  const firstFrameSrc = getFrameUrl(0, isMobile);
  const scrollCueOpacity = Math.max(0, 1 - Math.max(0, (scrollProgress - 0.84) / 0.12));

  return (
    <section
      ref={containerRef}
      aria-label={ui.hero.showcaseLabel}
      className="relative w-full h-[300vh] sm:h-[360vh] lg:h-[400vh] bg-[#07080b]"
    >
      {/* Sticky full-viewport cinematic stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#07080b]">
        {/* Instant first-frame fallback before canvas finishes decoding */}
        <img
          src={firstFrameSrc}
          alt={ui.hero.fallbackAlt}
          decoding="async"
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            firstFrameReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-hidden={firstFrameReady}
        />

        {/* Scroll-driven 80-frame WebP canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full block"
        />

        {/* Delicate top scrim so transparent header links stay legible on every frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07080b]/65 via-[#07080b]/25 to-transparent transition-opacity duration-500 ${
            contentVisible ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Measured bottom/center scrim reveals strictly with the final frame content */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b]/92 via-[#07080b]/50 to-[#07080b]/20 transition-opacity duration-500 ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Hero Content Overlay — pops up smoothly at the last frame (Frame 80) */}
        <div
          className={`relative z-20 flex h-full w-full flex-col justify-end pb-14 sm:pb-18 lg:pb-22 px-5 sm:px-8 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            contentVisible
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              : 'opacity-0 translate-y-7 scale-[0.98] pointer-events-none'
          }`}
          aria-hidden={!contentVisible}
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#e89d3c] mb-3.5">
                {CITY_COUNTRY_LABELS[locale]} · {ui.hero.eyebrowSuffix}
              </p>

              <h1 className="font-display text-[clamp(2.2rem,5vw,4.35rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#f3f1ed]">
                {t(content.brand.heroHeadline, locale)}
              </h1>

              <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#d4d6de] max-w-xl">
                {t(content.brand.heroBody, locale)}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildPath(locale, '/contact')}
                  tabIndex={contentVisible ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(buildPath(locale, '/contact'));
                  }}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#e89d3c] px-6 text-sm font-semibold text-[#07080b] hover:bg-[#f2af57] transition-colors whitespace-nowrap"
                >
                  <span>{t(content.cta.book, locale)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  tabIndex={contentVisible ? 0 : -1}
                  onClick={onListenFeatured}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.22] bg-[#07080b]/50 backdrop-blur-md px-5 text-sm font-medium text-[#f3f1ed] hover:border-white/[0.4] hover:bg-[#07080b]/70 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#e89d3c]" aria-hidden="true" />
                  <span>{t(content.cta.listen, locale)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Animated vertical scroll guide bar at bottom-right corner */}
        <div
          style={{
            opacity: scrollCueOpacity,
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-5 sm:bottom-8 sm:right-8 z-30 flex flex-col items-center gap-2.5 transition-opacity duration-200"
        >
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#e8e6e1] [writing-mode:vertical-rl] rotate-180 header-transparent-shadow">
            {ui.hero.scroll}
          </span>

          <div className="relative h-14 sm:h-16 w-[2px] overflow-hidden rounded-full bg-white/22">
            {/* Actual scroll progress fill */}
            <div
              className="absolute inset-x-0 top-0 h-full origin-top bg-[#e89d3c]/55"
              style={{ transform: `scaleY(${scrollProgress})` }}
            />
            {/* Continuous animated vertical guide runner */}
            <div className="scroll-guide-runner absolute inset-x-0 top-0 h-6 rounded-full bg-gradient-to-b from-transparent via-[#e89d3c] to-[#f3f1ed]" />
          </div>
        </div>
      </div>
    </section>
  );
}
