'use client';
import { motion, AnimatePresence } from 'framer-motion';

const SLOTS = [
  { label: 'Grounding', icon: 'check_circle', active: true },
  { label: 'Box Breathing', icon: 'air' },
  { label: 'Body Reflection', icon: 'self_improvement' },
  { label: 'Clarity Scribing', icon: 'edit_note' },
  { label: 'Peak Integration', icon: 'celebration' },
];

export default function BreakModal({
  nodeId,
  title,
  onClose,
}: {
  nodeId: number;
  title: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(52, 17, 91, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(167, 234, 213, 0.15) 0%, transparent 50%),
            rgba(10, 14, 20, 0.9)
          `,
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel rounded-xl shadow-2xl p-12 flex flex-col gap-12 border border-outline-variant/15 w-full max-w-5xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end">
              <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">
                {title} (EFT)
              </h1>
              <span className="font-label text-sm uppercase tracking-[0.2em] text-tertiary-dim shrink-0">
                Step {nodeId} of 5
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-secondary to-tertiary rounded-full transition-all duration-1000"
                style={{ width: `${(nodeId / 5) * 100}%` }}
              />
            </div>
          </div>

          {/* Content (asymmetric) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Main prompt */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="relative group">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-tertiary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                <p className="text-2xl md:text-3xl leading-relaxed font-light text-on-surface-variant">
                  Vividly imagine your future self, six months from now, standing in a place of
                  complete professional and personal alignment. Notice the details of your
                  environment—the air, the light, the quiet confidence in your posture.
                </p>
              </div>
              <div className="w-full min-h-[120px] border-b border-outline-variant/20 py-4 italic text-on-surface/40 font-light text-lg">
                Begin describing your visualization here...
              </div>
            </div>

            {/* Right rail — session steps */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h3 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface/50 px-2">
                Next in this Path
              </h3>
              <div className="flex flex-col gap-3">
                {SLOTS.map((slot) => (
                  <div
                    key={slot.label}
                    className={`p-5 rounded-lg flex items-center gap-4 transition-colors duration-500 ${
                      slot.active
                        ? 'bg-tertiary/10 border border-tertiary/20'
                        : 'bg-surface-container-low hover:bg-surface-container'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined ${slot.active ? 'text-tertiary' : 'text-on-surface/40'}`}
                      style={slot.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    >
                      {slot.icon}
                    </span>
                    <span className={slot.active ? 'font-medium text-tertiary' : 'text-on-surface/60'}>
                      {slot.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex justify-between items-center pt-8 border-t border-outline-variant/10">
            <button
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface font-medium transition-colors duration-500 px-8 py-4"
            >
              Save for later
            </button>
            <div className="flex gap-6">
              <button
                onClick={onClose}
                className="px-10 py-4 rounded-xl font-medium text-on-surface border border-outline-variant/30 hover:bg-surface-bright transition-all duration-500"
              >
                Finish Session
              </button>
              <button className="px-12 py-4 rounded-xl font-bold bg-gradient-to-r from-primary to-primary-dim text-on-primary-fixed shadow-lg shadow-primary/10 hover:opacity-90 transition-all duration-500 active:scale-95">
                Next Exercise
              </button>
            </div>
          </div>
        </motion.div>

        {/* Zen Pulse indicator */}
        <div className="fixed bottom-12 right-12 flex items-center gap-4 bg-surface-container-high/60 backdrop-blur-md p-4 rounded-full border border-outline-variant/20">
          <div className="w-3 h-3 bg-tertiary rounded-full shadow-[0_0_15px_rgba(181,249,227,0.6)]" />
          <span className="text-xs font-label uppercase tracking-widest text-on-surface/60">
            Flow State Active
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
