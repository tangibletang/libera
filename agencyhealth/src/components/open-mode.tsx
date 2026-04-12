'use client';

const LIBRARY = [
  { icon: 'touch_app', title: 'EFT', desc: 'Emotional Freedom Technique for immediate somatic release.', duration: '5 MINS', tint: 'text-secondary' },
  { icon: 'self_improvement', title: 'Meditation', desc: 'Guided sessions to foster deep celestial stillness and focus.', duration: '12 MINS', tint: 'text-tertiary' },
  { icon: 'edit_note', title: 'Reflection', desc: 'Structured journaling to navigate your internal landscape.', duration: '8 MINS', tint: 'text-primary-dim' },
  { icon: 'air', title: 'Breathwork', desc: 'Rhythmic patterns to regulate your autonomic nervous system.', duration: '3 MINS', tint: 'text-error-dim' },
];

export default function OpenMode() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Biometric Insights header */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row gap-8 items-end justify-between mb-8">
          <div>
            <span className="text-tertiary font-label text-sm tracking-[0.2em] uppercase mb-4 block">
              Biometric Insights
            </span>
            <h1 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface tracking-tight leading-none max-w-2xl">
              The space between <br />
              <span className="text-tertiary">stimulus and response.</span>
            </h1>
          </div>
        </div>

        {/* Elevated Stress card */}
        <div className="glass-panel p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 nebula-gradient opacity-10 blur-3xl -mr-20 -mt-20" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary zen-pulse shrink-0">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'opsz' 40" }}>
                  ecg
                </span>
              </div>
              <div>
                <h3 className="text-xl font-headline font-bold text-on-surface mb-2">
                  Elevated Stress Detected
                </h3>
                <p className="text-on-surface-variant max-w-md leading-relaxed">
                  You seem stressed based on Apple Health sync. Your HRV has dropped 15% in the
                  last hour. Try this Breathwork intervention to re-center.
                </p>
              </div>
            </div>
            <button className="px-8 py-4 bg-primary text-on-primary-fixed font-semibold rounded-xl hover:opacity-90 transition-all duration-500 shadow-xl flex items-center gap-3 shrink-0">
              Start Intervention
              <span className="material-symbols-outlined">play_arrow</span>
            </button>
          </div>
        </div>
      </section>

      {/* Exercise Library */}
      <section className="mb-16">
        <div className="flex justify-between items-baseline mb-8">
          <h2 className="text-2xl font-headline font-bold text-on-surface">Exercise Library</h2>
          <button className="text-tertiary text-sm hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LIBRARY.map((ex) => (
            <button
              key={ex.title}
              className="text-left bg-surface-container-low rounded-2xl p-6 hover:bg-surface-container-high transition-all duration-500 cursor-pointer group border border-transparent hover:border-outline-variant/20"
            >
              <div className={`w-12 h-12 rounded-lg bg-surface-variant flex items-center justify-center ${ex.tint} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <span className="material-symbols-outlined">{ex.icon}</span>
              </div>
              <h4 className="font-headline font-bold mb-2">{ex.title}</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">{ex.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-xs text-outline font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span>
                {ex.duration}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Habit Breaking */}
      <section className="mt-20">
        <div className="relative rounded-xl overflow-hidden p-1">
          <div className="absolute inset-0 nebula-gradient opacity-20" />
          <div className="relative bg-surface-container-highest/60 backdrop-blur-xl rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-outline-variant/10">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl font-headline font-extrabold text-on-surface mb-4">
                Habit Breaking
              </h2>
              <p className="text-on-surface-variant text-lg">
                Don&rsquo;t let the impulse win. If you&rsquo;re feeling the urge to engage in a
                destructive habit, use the EFT protocol now.
              </p>
            </div>
            <button className="group relative px-12 py-6 bg-surface text-tertiary border border-tertiary/30 rounded-full font-bold text-lg hover:bg-tertiary hover:text-on-tertiary transition-all duration-700 shadow-[0_0_40px_rgba(181,249,227,0.1)] overflow-hidden shrink-0">
              <span className="relative z-10">I feel a compulsion right now</span>
              <div className="absolute inset-0 bg-tertiary opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
