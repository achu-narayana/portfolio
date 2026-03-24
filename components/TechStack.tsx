'use client'

import Section from './Section'
import SectionLabel from './SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const categories = [
  {
    name: 'AI / ML / Data',
    items: ['Python', 'scikit-learn', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'SHAP', 'HuggingFace'],
  },
  {
    name: 'NLP',
    items: ['NLTK', 'spaCy', 'Transformers', 'BERT', 'LangChain', 'Sentence-BERT'],
  },
  {
    name: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    name: 'Backend & DB',
    items: ['FastAPI', 'Spring Boot', 'Node.js', 'MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    name: 'Cloud & DevOps',
    items: ['AWS (CLF-C02)', 'Streamlit Cloud', 'Vercel', 'Docker', 'Git', 'GitHub'],
  },
  {
    name: 'Tools',
    items: ['Jupyter', 'Google Colab', 'Overleaf', 'VS Code', 'Postman', 'Figma'],
  },
]

export default function TechStack() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section id="stack">
      <SectionLabel label="Tech Stack" index="02" />

      <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink-900 dark:text-ink-50 mb-12">
        Tools I work with
      </h2>

      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(({ name, items }, ci) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: ci * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 rounded-2xl bg-white dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700/60 hover:border-accent/50 dark:hover:border-accent/40 transition-colors group"
          >
            <p className="font-mono text-xs tracking-widest uppercase text-accent-dim dark:text-accent mb-4">
              {name}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map(item => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg text-xs font-body font-medium bg-ink-100 dark:bg-ink-700/80 text-ink-600 dark:text-ink-300 group-hover:bg-ink-100 dark:group-hover:bg-ink-700 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
