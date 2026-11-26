'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { detectDeviceTier, type DeviceTier } from '@/lib/deviceTier';
import { createStoryProgress } from '@/lib/storyProgress';
import { Hero } from './Hero';
import { SmoothScroll } from './SmoothScroll';
import { StoryController } from './StoryController';

const SceneCanvas = dynamic(
  () => import('./SceneCanvas').then((m) => m.SceneCanvas),
  { ssr: false }
);

interface LandingShellProps {
  cafeInfo: {
    name: string;
    tagline: string;
    locationLabel: string;
    todayHours: string;
  };
  children?: ReactNode;
}

export function LandingShell({ cafeInfo, children }: LandingShellProps) {
  const progressRef = useRef(createStoryProgress());
  const [tier, setTier] = useState<DeviceTier>('low');
  const [canvasReady, setCanvasReady] = useState(false);
  const [activeDrinkIndex, setActiveDrinkIndex] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const detected = detectDeviceTier();
    setTier(detected);
    if (detected === 'low') return;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setCanvasReady(true), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setCanvasReady(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectDrink = useCallback((index: number) => {
    setActiveDrinkIndex(index);
    progressRef.current.activeDrinkIndex = index;
    progressRef.current.swapTrigger += 1;
  }, []);

  const showCanvas = tier !== 'low' && canvasReady;

  return (
    <SmoothScroll>
      <div id="story-root" className="relative bg-[var(--kc-green-deep)] text-[var(--kc-cream)]">
        {showCanvas && (
          <SceneCanvas
            progressRef={progressRef}
            tier={tier}
            activeDrinkIndex={activeDrinkIndex}
          />
        )}

        <StoryController
          progressRef={progressRef}
          onChapterChange={setActiveChapter}
        />

        <Hero
          cafeName={cafeInfo.name}
          tagline={cafeInfo.tagline}
          locationLabel={cafeInfo.locationLabel}
          todayHours={cafeInfo.todayHours}
          activeDrinkIndex={activeDrinkIndex}
          onSelectDrink={handleSelectDrink}
          progressRef={progressRef}
          showPosterFallback={!showCanvas}
        />

        {/* Milestone 1 chapter skeleton (fleshed out in Milestones 2 & 3) */}
        <div className="relative z-20">
          <section id="chapter-origin" className="min-h-[120vh] px-5 py-24">
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
                Chapter 1 · Origin
              </p>
              <h2 className="kc-display mt-2 text-3xl font-black uppercase sm:text-5xl">
                Pure Joy In Every Sip
              </h2>
            </div>
          </section>

          <section id="chapter-roasting" className="min-h-[120vh] px-5 py-24">
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
                Chapter 2 · Roasting
              </p>
              <h2 className="kc-display mt-2 text-3xl font-black uppercase sm:text-5xl">
                Heat Wakes The Flavour
              </h2>
            </div>
          </section>

          <section id="chapter-extraction" className="min-h-[120vh] px-5 py-24">
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
                Chapter 3 · Grind &amp; Extraction
              </p>
              <h2 className="kc-display mt-2 text-3xl font-black uppercase sm:text-5xl">
                Ground Fresh, Pulled Slow
              </h2>
            </div>
          </section>

          <section id="chapter-cup" className="min-h-[120vh] px-5 py-24">
            <div className="mx-auto max-w-4xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--kc-amber)]">
                Chapter 4 · Cup, Pulse &amp; Seat Hold
              </p>
              <h2 className="kc-display mt-2 text-3xl font-black uppercase sm:text-5xl">
                Your Cup Is Ready. Is Your Seat?
              </h2>
              <div className="mt-10">{children}</div>
            </div>
          </section>
        </div>

        {/* Minimal chapter indicator for Milestone 1 */}
        {activeChapter > 0 && (
          <div className="pointer-events-none fixed bottom-4 inset-x-0 z-30 flex justify-center">
            <div className="rounded-full border border-white/15 bg-[#0b2a22]/90 px-4 py-1.5 text-xs font-semibold text-[var(--kc-cream)] shadow-lg">
              {activeChapter} / 4
            </div>
          </div>
        )}
      </div>
    </SmoothScroll>
  );
}
