import { TIERS } from '../../utils/tier'
import LockIcon from '../ui/LockIcon'

export default function TierTabs({ activeTier, unlockedTier, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {TIERS.map((tier) => {
        const locked = tier > unlockedTier
        const active = tier === activeTier
        return (
          <button
            key={tier}
            disabled={locked}
            onClick={() => onSelect(tier)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 font-display text-sm tracking-wide transition-all
              ${active ? 'border-cyan-300 bg-cyan-400/20 text-cyan-100 shadow-glow' : 'border-cyan-400/20 text-slate-400'}
              ${locked ? 'cursor-not-allowed opacity-40' : 'hover:border-cyan-300/60 hover:text-cyan-200'}`}
          >
            {locked && <LockIcon />}
            TIER {tier}
          </button>
        )
      })}
    </div>
  )
}
