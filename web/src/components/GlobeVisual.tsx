import { motion } from 'framer-motion';
import { Panel } from './Panel';

export function GlobeVisual() {
  return (
    <Panel>
      <div className="relative flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10">
        <motion.div
          className="absolute h-72 w-72 rounded-full border border-cyan-300/40"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
        />
        <motion.div
          className="absolute h-52 w-52 rounded-full border border-fuchsia-300/30"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
        />
        <motion.div
          className="h-4 w-4 rounded-full bg-cyan-300"
          animate={{ y: [-6, 6, -6], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
        <p className="absolute bottom-4 text-xs uppercase tracking-[0.25em] text-cyan-100/70">Network Intelligence Core</p>
      </div>
    </Panel>
  );
}
