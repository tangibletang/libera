'use client';
import { useMode } from '@/context/mode-provider';

export default function ModeToggle() {
  const { mode, setView } = useMode();

  return (
    <div className="flex bg-surface-container rounded-full p-1 border border-outline-variant/10">
      <button
        onClick={() => setView('path')}
        className={`px-6 py-1.5 rounded-full text-sm transition-all duration-500 ${
          mode === 'path'
            ? 'font-semibold text-tertiary-fixed bg-primary/10'
            : 'font-medium text-on-surface/60 hover:opacity-80'
        }`}
      >
        Path
      </button>
      <button
        onClick={() => setView('open')}
        className={`px-6 py-1.5 rounded-full text-sm transition-all duration-500 ${
          mode === 'open'
            ? 'font-semibold text-tertiary-fixed bg-primary/10'
            : 'font-medium text-on-surface/60 hover:opacity-80'
        }`}
      >
        Open
      </button>
    </div>
  );
}
