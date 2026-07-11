import { esiTone } from '../../utils/tier'

export default function EsiBadge({ esi }) {
  const tone = esiTone(esi)
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${tone.border} bg-black/40 px-2.5 py-1 font-display text-xs tracking-wide ${tone.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.bar}`} />
      ESI {esi.toFixed(2)}
    </span>
  )
}
