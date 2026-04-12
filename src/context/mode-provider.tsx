'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

export type View = 'sanctuary' | 'path' | 'open';

type ModeCtxVal = {
  view: View;
  setView: (v: View) => void;
  /** Convenience: 'path' if view is sanctuary or path, 'open' if open */
  mode: 'path' | 'open';
};

const ModeCtx = createContext<ModeCtxVal | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>('sanctuary');
  const mode = view === 'open' ? 'open' : 'path';
  return (
    <ModeCtx.Provider value={{ view, setView, mode }}>
      {children}
    </ModeCtx.Provider>
  );
}

export const useMode = () => {
  const ctx = useContext(ModeCtx);
  if (!ctx) throw new Error('useMode must be used inside ModeProvider');
  return ctx;
};
