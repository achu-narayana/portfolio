'use client'

import Section from './Section'
import SectionLabel from './SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, Linkedin, Mail, FileDown, ArrowUpRight } from 'lucide-react'

const links = [
  {
    icon: Github,
    label: 'GitHub',
    sub: 'achu-narayana',
    href: 'https://github.com/achu-narayana',
    color: 'hover:border-ink-500 dark:hover:border-ink-400',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    sub: 'Connect with me',
    href: 'https://linkedin.com/in/archana-narayana',
    color: 'hover:border-blue-400 dark:hover:border-blue-500',
  },
  {
    icon: Mail,
    label: 'Email',
    sub: 'archana@example.com',
    href: 'mailto:archana@example.com',
    color: 'hover:border-accent dark:hover:border-accent',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section id="contact" className="bg-ink-100/50 dark:bg-ink-800/20">
      <SectionLabel label="Contact" index="05" />

      <div className="max-w-2xl">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink-900 dark:text-ink-50 mb-5 leading-tight">
          Let's build something
          <br />
          <span className="text-ink-400 dark:text-ink-500">meaningful together.</span>
        </h2>
        <p className="font-body text-ink-500 dark:text-ink-400 leading-relaxed mb-12">
          I'm actively looking for AI/ML internship opportunities — preferably Hyderabad-based,
          with PPO potential. If you're working on something interesting, I'd love to hear about it.
        </p>
      </div>

      <div ref={ref} className="grid sm:grid-cols-3 gap-4 mb-10">
        {links.map(({ icon: Icon, label, sub, href, color }, i) => (
          <motion.a
            key={label}
            href={href}
            target={label !== 'Email' ? '_blank' : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`group flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700/60 ${color} transition-all duration-200`}
          >
            <div className="w-10 h-10 rounded-xl bg-ink-100 dark:bg-ink-700 flex items-center justify-center shrink-0 group-hover:bg-accent/20 dark:group-hover:bg-accent/10 transition-colors">
              <Icon size={18} className="text-ink-600 dark:text-ink-300" />
            </div>
            <div className="min-w-0">
              <p className="font-body font-semibold text-sm text-ink-800 dark:text-ink-100">{label}</p>
              <p className="font-mono text-xs text-ink-400 dark:text-ink-500 truncate">{sub}</p>
            </div>
            <ArrowUpRight size={14} className="ml-auto shrink-0 text-ink-300 dark:text-ink-600 group-hover:text-ink-600 dark:group-hover:text-ink-300 transition-colors" />
          </motion.a>
        ))}
      </div>

      {/* Resume download */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-ink-900 dark:bg-ink-100 text-ink-50 dark:text-ink-900 font-body font-semibold text-sm hover:bg-ink-700 dark:hover:bg-ink-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <FileDown size={16} />
          Download Résumé
        </a>
      </motion.div>

      {/* Footer bar */}
      <div className="mt-20 pt-8 border-t border-ink-200 dark:border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-ink-400 dark:text-ink-600">
          © {new Date().getFullYear()} Archana Narayana · Built with Next.js & Tailwind CSS
        </p>
        <p className="font-mono text-xs text-ink-400 dark:text-ink-600">
          Hyderabad, IN 🇮🇳
        </p>
      </div>
    </Section>
  )
}
