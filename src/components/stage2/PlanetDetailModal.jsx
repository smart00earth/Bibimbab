import EsiBadge from '../ui/EsiBadge'
import NeonButton from '../ui/NeonButton'
import StatusBadge from '../ui/StatusBadge'

const SPEC_ROWS = [
  { key: 'gravity', label: '중력 GRAVITY' },
  { key: 'atmosphere', label: '대기 ATMOSPHERE' },
  { key: 'temperature', label: '온도 TEMPERATURE' },
]

// 각 행성의 실측/추정 데이터를 기준으로 한 전술 등급 판정 (정상 · 위험 · 극한 · 미상)
const SPEC_STATUS = {
  moon: { gravity: 'danger', atmosphere: 'extreme', temperature: 'extreme' },
  mars: { gravity: 'danger', atmosphere: 'extreme', temperature: 'extreme' },
  mercury: { gravity: 'danger', atmosphere: 'extreme', temperature: 'extreme' },
  venus: { gravity: 'normal', atmosphere: 'extreme', temperature: 'extreme' },
  jupiter: { gravity: 'danger', atmosphere: 'extreme', temperature: 'extreme' },
  saturn: { gravity: 'normal', atmosphere: 'extreme', temperature: 'extreme' },
  uranus: { gravity: 'normal', atmosphere: 'extreme', temperature: 'extreme' },
  neptune: { gravity: 'normal', atmosphere: 'extreme', temperature: 'extreme' },
  europa: { gravity: 'danger', atmosphere: 'extreme', temperature: 'extreme' },
  titan: { gravity: 'danger', atmosphere: 'danger', temperature: 'extreme' },
  'kepler-22b': { gravity: 'unknown', atmosphere: 'unknown', temperature: 'danger' },
  'trappist-1e': { gravity: 'normal', atmosphere: 'unknown', temperature: 'danger' },
}

export default function PlanetDetailModal({ planet, onClose, onStartQuiz, onStartSimulator }) {
  if (!planet) return null

  const specStatus = SPEC_STATUS[planet.id] ?? {}

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto p-6 sm:p-8"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 font-display text-sm text-slate-400 hover:text-cyan-300"
        >
          ✕ CLOSE
        </button>

        <p className="font-display text-xs tracking-[0.3em] text-cyan-400/70">TIER {planet.tier} · {planet.type}</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h2 className="text-glow font-display text-3xl font-black text-cyan-100">{planet.name}</h2>
          <EsiBadge esi={planet.specs.esi} />
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-cyan-400/20">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="bg-black/50">
                <th className="px-4 py-3 font-display text-[10px] tracking-widest text-cyan-400/60">지표 INDICATOR</th>
                <th className="px-4 py-3 font-display text-[10px] tracking-widest text-cyan-400/60">측정값 VALUE</th>
                <th className="px-4 py-3 font-display text-[10px] tracking-widest text-cyan-400/60">판정 STATUS</th>
              </tr>
            </thead>
            <tbody>
              {SPEC_ROWS.map(({ key, label }) => (
                <tr key={key} className="border-t border-cyan-400/10 bg-black/30">
                  <td className="whitespace-nowrap px-4 py-3 align-top font-display text-xs tracking-wide text-cyan-100/80">
                    {label}
                  </td>
                  <td className="px-4 py-3 align-top font-body text-sm leading-snug text-slate-300">
                    {planet.specs[key]}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <StatusBadge level={specStatus[key]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 rounded-xl border border-rose-400/20 bg-black/30 p-4">
          <p className="font-display text-[10px] tracking-widest text-rose-400/70">HAZARD PROTOCOL</p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {planet.specs.hazard.map((h) => (
              <li key={h} className="flex items-start gap-1.5 text-xs text-slate-300">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-rose-400" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <p className="font-display text-[10px] tracking-widest text-cyan-400/60">ENVIRONMENTAL ANALYSIS REPORT</p>
          <p className="mt-2 font-body text-[15px] leading-8 text-slate-300">{planet.description}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <NeonButton variant="ghost" className="flex-1" onClick={() => onStartQuiz(planet)}>
            이 행성 생존 퀴즈 도전하기
          </NeonButton>
          <NeonButton className="flex-1" onClick={() => onStartSimulator(planet)}>
            생존 시뮬레이터 가동
          </NeonButton>
        </div>
      </div>
    </div>
  )
}
