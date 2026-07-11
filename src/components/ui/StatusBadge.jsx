const TONE = {
  normal: { label: '정상', text: 'text-emerald-300', border: 'border-emerald-400/40', bar: 'bg-emerald-400' },
  danger: { label: '위험', text: 'text-amber-300', border: 'border-amber-400/40', bar: 'bg-amber-400' },
  extreme: { label: '극한', text: 'text-rose-300', border: 'border-rose-400/40', bar: 'bg-rose-400' },
  unknown: { label: '미상', text: 'text-slate-400', border: 'border-slate-500/40', bar: 'bg-slate-500' },
}

export default function StatusBadge({ level }) {
  const tone = TONE[level] ?? TONE.unknown
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${tone.border} bg-black/40 px-2.5 py-1 font-display text-xs tracking-wide ${tone.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.bar}`} />
      {tone.label}
    </span>
  )
}
