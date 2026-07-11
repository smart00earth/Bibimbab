import GlassPanel from '../ui/GlassPanel'
import EsiBadge from '../ui/EsiBadge'

export default function PlanetCard({ planet, onSelect }) {
  return (
    <GlassPanel
      as="button"
      onClick={() => onSelect(planet)}
      className="group flex cursor-pointer flex-col gap-3 p-5 text-left transition-all hover:border-cyan-300/50 hover:shadow-glow-lg"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-cyan-100">{planet.name}</h3>
          <p className="text-xs uppercase tracking-wide text-slate-400">{planet.type}</p>
        </div>
        <EsiBadge esi={planet.specs.esi} />
      </div>
      <ul className="space-y-1">
        {planet.specs.hazard.slice(0, 2).map((h) => (
          <li key={h} className="flex items-start gap-1.5 text-xs text-slate-400">
            <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-rose-400" />
            {h}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-1 text-xs font-medium text-cyan-400/70 group-hover:text-cyan-300">
        상세 리포트 열람 →
      </span>
    </GlassPanel>
  )
}
