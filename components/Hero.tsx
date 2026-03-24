'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">

      {/* Ambient background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/8 dark:bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-ink-400/5 dark:bg-ink-600/10 blur-[100px]" />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(var(--grid-color, #3f3f46) 1px, transparent 1px), linear-gradient(90deg, var(--grid-color, #3f3f46) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Status pill */}
        <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-medium border border-accent/40 text-accent-dim dark:text-accent bg-accent/5 dark:bg-accent/10 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
            Open to internships & opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-tight text-ink-900 dark:text-ink-50 mb-4 leading-[0.95]"
        >
          Archana
          <br />
          <span className="text-ink-400 dark:text-ink-500">Narayana</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp(0.35)}
          className="font-mono text-sm sm:text-base text-accent-dim dark:text-accent tracking-widest uppercase mb-6"
        >
          AI · ML · NLP Engineer
        </motion.p>

        {/* Value proposition */}
        <motion.p
          {...fadeUp(0.45)}
          className="font-body text-lg sm:text-xl text-ink-500 dark:text-ink-400 max-w-2xl mx-auto leading-relaxed text-balance mb-12"
        >
          I build intelligent systems that turn messy data into production-ready ML products —
          from churn prediction to NLP pipelines — with clean code and explainable results.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp(0.55)}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-800 dark:bg-ink-100 text-ink-100 dark:text-ink-900 font-body font-medium text-sm hover:bg-ink-700 dark:hover:bg-ink-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles size={14} />
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink-300 dark:border-ink-700 text-ink-700 dark:text-ink-300 font-body font-medium text-sm hover:border-ink-500 dark:hover:border-ink-500 hover:text-ink-900 dark:hover:text-ink-100 transition-all"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-400 dark:text-ink-600"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  )
}
