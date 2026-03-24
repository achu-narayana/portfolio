'use client'

import Section from './Section'
import SectionLabel from './SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

interface Project {
  title: string
  description: string
  tags: string[]
  github: string
  demo?: string
  featured?: boolean
  index: string
}

const projects: Project[] = [
  {
    title: 'Customer Churn Predictor',
    description:
      'End-to-end ML pipeline that predicts customer churn for energy companies. Random Forest classifier with SHAP-based explainability. Deployed on Streamlit Cloud with a clean interactive UI. Achieved 85%+ accuracy on the BCG PowerCo dataset.',
    tags: ['Python', 'Random Forest', 'SHAP', 'Streamlit', 'Pandas', 'scikit-learn'],
    github: 'https://github.com/achu-narayana',
    demo: 'https://streamlit.io',
    featured: true,
    index: '01',
  },
  {
    title: 'E-Commerce Platform',
    description:
      'Full-stack e-commerce application with JWT auth, product catalog, cart management, and an order pipeline. Glassmorphism dark UI in React.js backed by Spring Boot REST APIs and MySQL.',
    tags: ['React.js', 'Spring Boot', 'JWT', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/achu-narayana',
    index: '02',
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'Responsive single-page portfolio built with React + Vite + Tailwind CSS and Framer Motion animations. Deployed on Vercel with smooth scroll navigation and a custom dark-purple glassmorphism aesthetic.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    github: 'https://github.com/achu-narayana/archanasurawi-portfolio',
    demo: 'https://vercel.app',
    index: '03',
  },
  {
    title: 'NLP Sentiment Analyzer',
    description:
      'A fine-tuned BERT model for sentiment classification on product reviews. Integrated with a FastAPI backend and a minimal React dashboard showing per-sentence sentiment heatmaps.',
    tags: ['Python', 'BERT', 'HuggingFace', 'FastAPI', 'React', 'NLP'],
    github: 'https://github.com/achu-narayana',
    index: '04',
  },
]

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group rounded-2xl border bg-white dark:bg-ink-800/60 border-ink-200 dark:border-ink-700/60 hover:border-accent/40 dark:hover:border-accent/30 transition-all duration-300 overflow-hidden ${
        project.featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Top accent line */}
      {project.featured && (
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      )}

      <div className={`p-7 ${project.featured ? 'md:flex md:gap-10 md:items-start' : ''}`}>
        {/* Index */}
        <div className={project.featured ? 'md:shrink-0' : ''}>
          <p className="font-mono text-xs text-ink-400 dark:text-ink-600 mb-2">{project.index}</p>
          <h3 className="font-display font-bold text-xl text-ink-900 dark:text-ink-50 mb-3 group-hover:text-accent-dim dark:group-hover:text-accent transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="flex-1">
          <p className="font-body text-sm text-ink-500 dark:text-ink-400 leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md font-mono text-xs bg-ink-100 dark:bg-ink-700 text-ink-600 dark:text-ink-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-ink-600 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50 transition-colors"
            >
              <Github size={14} />
              View Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-body font-medium text-accent-dim dark:text-accent hover:text-ink-900 dark:hover:text-ink-50 transition-colors"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" className="bg-ink-100/50 dark:bg-ink-800/20">
      <SectionLabel label="Featured Projects" index="03" />

      <div className="flex items-end justify-between mb-12">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink-900 dark:text-ink-50">
          Things I've built
        </h2>
        <a
          href="https://github.com/achu-narayana"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-body text-ink-500 dark:text-ink-400 hover:text-ink-900 dark:hover:text-ink-100 transition-colors"
        >
          All projects <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} delay={i * 0.1} />
        ))}
      </div>
    </Section>
  )
}
