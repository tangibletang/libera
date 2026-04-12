'use client';
import { useState } from 'react';
import BreakModal from './break-modal';

type NodeState = 'completed' | 'focus' | 'locked' | 'upcoming';

const NODES: { id: number; title: string; state: NodeState; icon: string; sub?: string }[] = [
  { id: 1, title: 'Celestial Sanctuary', state: 'completed', icon: 'check_circle', sub: 'Completed' },
  { id: 2, title: 'EFT Grounding', state: 'focus', icon: 'spa', sub: 'Session in focus' },
  { id: 3, title: 'Future Self Projection', state: 'locked', icon: 'lock', sub: 'Locked' },
  { id: 4, title: 'Primal Breathwork', state: 'upcoming', icon: 'auto_awesome' },
];

export default function PathMode() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <>
      {/* Nebula background blobs */}
      <div className="fixed top-[20%] -left-[10%] w-[500px] h-[500px] pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(52, 17, 91, 0.4) 0%, transparent 70%)' }} />
      <div className="fixed bottom-[10%] -right-[5%] w-[600px] h-[600px] pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(181, 249, 227, 0.05) 0%, transparent 60%)' }} />

      <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-24 py-12">
        {/* SVG dashed path spine */}
        <svg
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full min-h-[1200px] pointer-events-none"
          viewBox="0 0 400 1200"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="gradient-path" x1="200" y1="0" x2="200" y2="1100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#eaedff" />
              <stop offset="1" stopColor="#b5f9e3" />
            </linearGradient>
          </defs>
          <path
            d="M200 0C200 100 350 150 350 300C350 450 50 550 50 700C50 850 350 950 350 1100"
            stroke="url(#gradient-path)"
            strokeWidth="4"
            strokeDasharray="12 12"
            opacity="0.2"
          />
        </svg>

        {/* Node 1: Completed */}
        <div className="relative z-10 flex flex-col items-center group">
          <button
            onClick={() => setActiveId(1)}
            className="w-32 h-32 rounded-full bg-tertiary-container/20 backdrop-blur-xl border-4 border-tertiary flex items-center justify-center shadow-[0_0_40px_rgba(181,249,227,0.2)] transition-transform duration-700 group-hover:scale-105"
          >
            <span className="material-symbols-outlined text-tertiary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
          </button>
          <div className="mt-4 text-center">
            <h3 className="font-headline font-bold text-lg text-on-surface">Celestial Sanctuary</h3>
            <p className="text-xs font-label uppercase tracking-widest text-tertiary opacity-80">Completed</p>
          </div>
        </div>

        {/* Node 2: Current Active (Zen Pulse) */}
        <div className="relative z-10 flex flex-col items-center ml-48 group">
          <div className="absolute -inset-8 bg-tertiary/10 rounded-full blur-2xl animate-pulse" />
          <button
            onClick={() => setActiveId(2)}
            className="w-40 h-40 rounded-full bg-surface-variant/40 backdrop-blur-2xl border-2 border-primary-dim flex items-center justify-center shadow-2xl transition-transform duration-700 group-hover:scale-105 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-tertiary/20 rounded-full opacity-50" />
            <span className="material-symbols-outlined text-primary text-5xl relative z-10">spa</span>
            <div className="absolute w-full h-full rounded-full border-2 border-tertiary/40 scale-110 opacity-20" />
          </button>
          <div className="mt-6 text-center">
            <h3 className="font-headline font-bold text-xl text-primary">EFT Grounding</h3>
            <p className="text-xs font-label uppercase tracking-widest text-primary-fixed-dim">Session in focus</p>
          </div>
          <button
            onClick={() => setActiveId(2)}
            className="mt-6 px-8 py-3 bg-primary text-on-primary-fixed font-bold rounded-xl shadow-lg hover:shadow-primary/20 transition-all duration-500"
          >
            Start 5 Mins
          </button>
        </div>

        {/* Node 3: Locked */}
        <div className="relative z-10 flex flex-col items-center -ml-56 opacity-60 group">
          <div className="w-28 h-28 rounded-full bg-surface-container-highest/40 backdrop-blur-lg border border-outline-variant flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            <span className="material-symbols-outlined text-outline text-3xl">lock</span>
          </div>
          <div className="mt-4 text-center">
            <h3 className="font-headline font-semibold text-lg text-on-surface-variant">Future Self Projection</h3>
            <p className="text-xs font-label uppercase tracking-widest text-outline">Locked</p>
          </div>
        </div>

        {/* Node 4: Locked/Upcoming */}
        <div className="relative z-10 flex flex-col items-center ml-40 opacity-40 group">
          <div className="w-24 h-24 rounded-full bg-surface-container-highest/40 backdrop-blur-md border border-outline-variant flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            <span className="material-symbols-outlined text-outline text-2xl">auto_awesome</span>
          </div>
          <div className="mt-4 text-center">
            <h3 className="font-headline font-semibold text-base text-on-surface-variant">Primal Breathwork</h3>
          </div>
        </div>
      </div>

      {activeId !== null && (
        <BreakModal
          nodeId={activeId}
          title={NODES.find((n) => n.id === activeId)!.title}
          onClose={() => setActiveId(null)}
        />
      )}
    </>
  );
}
