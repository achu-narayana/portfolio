interface SectionLabelProps {
  label: string
  index?: string
}

export default function SectionLabel({ label, index }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4 mb-12">
      {index && (
        <span className="font-mono text-xs text-ink-400 dark:text-ink-600 select-none">
          {index}
        </span>
      )}
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent-dim dark:text-accent">
        {label}
      </span>
      <div className="flex-1 h-px bg-ink-200 dark:bg-ink-800" />
    </div>
  )
}
