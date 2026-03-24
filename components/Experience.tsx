'use client'

import Section from './Section'
import SectionLabel from './SectionLabel'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface Role {
  company: string
  role: string
  period: string
  type: string
  achievements: string[]
}

const experience: Role[] = [
  {
    company: 'BCG X · Forage',
    role: 'Data Science Virtual Intern',
    period: 'Jan 2025 · Remote',
    type: 'Simulation',
    achievements: [
      'Completed full data science simulation on the PowerCo churn dataset: EDA, feature engineering, model training.',
      'Implemented a Random Forest classifier achieving 85%+ accuracy with SHAP-based feature explanations.',
      'Delivered a professional executive summary and documented methodology in GitHub README.',
    ],
  },
  {
    company: 'Anurag University',
    role: 'B.Tech CSE Student · AI/ML Specialization',
    period: 'Aug 2021 – Present · Hyderabad',
    type: 'Education',
    achievements: [
      'Maintaining 8.00 CGPA across core CS and AI/ML coursework.',
      'Coursework: Data Structures, DBMS, OS, Computer Networks, Machine Learning, NLP, Cloud Computing.',
      'Built and deployed 5+ projects including an e-commerce platform and churn predictor as part of portfolio development.',
    ],
  },
  {
    company: 'Self-Directed Learning',
    role: 'AWS Cloud Practitioner Candidate',
    period: 'Mar 2025 · Ongoing',
    type: 'Certification',
    achievements: [
      'Structured 2-week study plan covering all CLF-C02 domains: Cloud Concepts, Security, Technology, Billing.',
      'Completing AWS Skill Builder labs, Udemy practice exams, and Whizlabs mock tests.',
      'Target: AWS Certified Cloud Practitioner exam, April 2025.',
    ],
  },
  {
    company: 'Open Source & Hackathons',
    role: 'Participant · Google Girl Hackathon · BNY Code Divas',
    period: '2024 – Present',
    type: 'Community',
    achievements: [
      'Actively participating in women-in-tech hackathons and coding competitions.',
      'Exploring Amazon WoW and Microsoft Codess programs for mentorship and internship opportunities.',
    ],
  },
]

const typeColors: Record<string, string> = {
  Simulation:   'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Education:    'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Certification:'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Community:    'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section id="experience">
      <SectionLabel label="Experience" index="04" />

      <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink-900 dark:text-ink-50 mb-12">
        Where I've been
      </h2>

      {/* Timeline */}
      <div ref={ref} className="relative space-y-0">
        {/* Vertical line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-ink-200 dark:bg-ink-800 ml-[5px] hidden sm:block" />

        {experience.map((role, i) => (
          <motion.div
            key={role.company}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative sm:pl-10 pb-10 last:pb-0 group"
          >
            {/* Dot */}
            <div className="hidden sm:block absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 border-accent bg-ink-50 dark:bg-ink-900 group-hover:bg-accent transition-colors" />

            <div className="p-6 rounded-2xl bg-white dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700/60 hover:border-accent/40 dark:hover:border-accent/30 transition-colors">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-display font-semibold text-lg text-ink-900 dark:text-ink-50">
                    {role.company}
                  </h3>
                  <p className="font-body text-sm text-ink-500 dark:text-ink-400 mt-0.5">
                    {role.role}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium ${typeColors[role.type]}`}>
                    {role.type}
                  </span>
                  <span className="font-mono text-xs text-ink-400 dark:text-ink-600">
                    {role.period}
                  </span>
                </div>
              </div>

              {/* Achievements */}
              <ul className="space-y-1.5">
                {role.achievements.map((ach, j) => (
                  <li key={j} className="flex gap-2 text-sm font-body text-ink-500 dark:text-ink-400 leading-relaxed">
                    <span className="text-accent-dim dark:text-accent shrink-0 mt-1.5 text-xs">▸</span>
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
