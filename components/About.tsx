'use client'

import Section from './Section'
import SectionLabel from './SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, MapPin, Target } from 'lucide-react'

const stats = [
  { value: '8.0',   label: 'CGPA',         sub: 'B.Tech CSE' },
  { value: '5+',    label: 'Projects',      sub: 'Deployed / Production' },
  { value: '2027',  label: 'Graduating',    sub: 'Anurag University' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section id="about" className="bg-ink-100/50 dark:bg-ink-800/20">
      <SectionLabel label="About Me" index="01" />

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left: prose */}
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink-900 dark:text-ink-50 mb-6 leading-tight">
            Building ML systems that
            <br />
            <span className="text-ink-400 dark:text-ink-500">actually ship.</span>
          </h2>
          <div className="space-y-4 font-body text-ink-500 dark:text-ink-400 leading-relaxed">
            <p>
              I'm a 3rd-year Computer Science student at Anurag University, Hyderabad, specializing
              in AI, Machine Learning, and NLP. My philosophy is simple: models that can't be
              explained and deployed aren't useful.
            </p>
            <p>
              I focus on the full arc — from raw data and feature engineering to model training,
              SHAP-based explainability, and cloud deployment. I care deeply about clean code,
              reproducibility, and building things people can actually use.
            </p>
            <p>
              When I'm not training models, I'm building full-stack apps (React + Spring Boot),
              preparing for AWS certification, and exploring how AI can preserve cultural heritage.
            </p>
          </div>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {['Python', 'AI/ML', 'NLP', 'Data Science', 'Full-Stack', 'AWS'].map(t => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-mono border border-ink-200 dark:border-ink-700 text-ink-500 dark:text-ink-400 bg-white dark:bg-ink-800">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right: stats + meta */}
        <div ref={ref} className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map(({ value, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="p-5 rounded-2xl bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700 text-center"
              >
                <p className="font-display font-bold text-2xl text-ink-900 dark:text-ink-50">{value}</p>
                <p className="font-body font-medium text-xs text-ink-700 dark:text-ink-300 mt-0.5">{label}</p>
                <p className="font-mono text-[10px] text-ink-400 dark:text-ink-600 mt-0.5">{sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Info cards */}
          <div className="space-y-3">
            {[
              { icon: MapPin,        text: 'Hyderabad, Telangana, IN' },
              { icon: GraduationCap, text: 'B.Tech CSE · Anurag University · 2027' },
              { icon: Target,        text: 'Targeting AI/ML roles · 15+ LPA' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700">
                <Icon size={14} className="text-accent-dim dark:text-accent shrink-0" />
                <span className="font-body text-sm text-ink-600 dark:text-ink-300">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
