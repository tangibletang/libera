import { TrendingUp, Activity, Moon, Zap } from 'lucide-react';

const METRICS = [
  { Icon: Activity, label: 'HRV Trend', value: '+4.2%', sub: 'Last 7 days', tint: 'text-tertiary' },
  { Icon: Moon, label: 'Sleep Quality', value: '82', sub: 'Avg score', tint: 'text-lavender' },
  { Icon: Zap, label: 'Willpower', value: '68%', sub: 'Today', tint: 'text-amber' },
  { Icon: TrendingUp, label: 'Streak Momentum', value: '5 days', sub: 'Current', tint: 'text-rose' },
];

export default function InsightsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header>
        <p className="text-[10px] tracking-[0.3em] text-ink-muted uppercase">Insights</p>
        <h1 className="font-display text-4xl text-ink leading-snug mt-1">
          Patterns in your practice.
        </h1>
        <p className="mt-3 text-sm text-ink-soft max-w-xl leading-relaxed">
          A quiet read of your biometrics, mood, and focus over time.
        </p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="p-5 rounded-2xl bg-panel/60 border border-border hover:border-border-strong transition-colors glow-edge"
          >
            <div className="w-9 h-9 rounded-lg bg-elevated border border-border flex items-center justify-center">
              <m.Icon size={16} className={m.tint} strokeWidth={1.5} />
            </div>
            <p className="mt-4 font-display text-3xl text-ink">{m.value}</p>
            <p className="text-sm text-ink-soft mt-1">{m.label}</p>
            <p className="text-[10px] tracking-widest text-ink-whisper uppercase mt-1">{m.sub}</p>
          </div>
        ))}
      </div>

      <section className="p-8 rounded-2xl bg-panel/70 border border-border glow-edge">
        <h2 className="font-display text-xl text-ink">Weekly reflection</h2>
        <p className="mt-3 text-sm text-ink-soft leading-relaxed max-w-2xl">
          Your focus windows are consistent across the week. HRV dips on Mondays — consider a
          longer breathwork practice to smooth the transition into the week.
        </p>
      </section>
    </div>
  );
}
