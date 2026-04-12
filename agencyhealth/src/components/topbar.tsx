'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMode } from '@/context/mode-provider';
import ModeToggle from './mode-toggle';

export default function Topbar() {
  const pathname = usePathname();
  const { view } = useMode();

  const isSettings = pathname === '/settings';

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0a0e14]/40 backdrop-blur-xl shadow-[0_20px_40px_0_rgba(222,230,245,0.06)] tonal-bleed">
      <div className="flex justify-between items-center px-8 py-6 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-on-surface font-bold text-lg font-headline tracking-tight">
            AgencyHealth
          </Link>
          {/* Streak pill — hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-tertiary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_fire_department
            </span>
            <span className="text-sm font-medium">5 Days - Did you spend your 5 mins today?</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {!isSettings && <ModeToggle />}
          <Link
            href="/settings"
            className="material-symbols-outlined text-on-surface hover:opacity-80 transition-all duration-500 scale-95"
          >
            settings
          </Link>
        </div>
      </div>
    </header>
  );
}
