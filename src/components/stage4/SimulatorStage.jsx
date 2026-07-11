import { useRef, useState } from 'react'
import GlassPanel from '../ui/GlassPanel'
import NeonButton from '../ui/NeonButton'
import ActionToast from '../ui/ActionToast'
import { getPlanetSeverity, FEASIBILITY_SURVIVAL_CAP } from '../../utils/planetSeverity'

const MAX_DAYS = 5
const SUCCESS_RATE_THRESHOLD = 90
const SURVIVAL_MIN_RESOURCE = 30

function clamp(value, min = 0, max = 100) {
  return Math.min(max, Math.max(min, value))
}

function gaugeTone(value) {
  if (value >= 60) return { text: 'text-emerald-300', bar: 'bg-emerald-400' }
  if (value >= 30) return { text: 'text-cyan-300', bar: 'bg-cyan-400' }
  return { text: 'text-rose-300', bar: 'bg-rose-400' }
}

function StatGauge({ label, value }) {
  const tone = gaugeTone(value)
  return (
    <div className="rounded-xl border border-cyan-400/20 bg-black/40 p-3 font-mono">
      <div className="flex items-center justify-between text-xs tracking-widest text-slate-400">
        <span>[{label}]</span>
        <span className={tone.text}>{Math.round(value)}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-900/60">
        <div
          className={`h-full ${tone.bar} transition-all duration-300`}
          style={{ width: `${clamp(value)}%` }}
        />
      </div>
    </div>
  )
}

export default function SimulatorStage({ planet, onExit }) {
  const feasibility = getPlanetSeverity(planet?.id).feasibility
  const survivalCap = FEASIBILITY_SURVIVAL_CAP[feasibility] ?? 100
  const initialSurvivalRate = clamp(Math.round((planet?.specs?.esi ?? 0.5) * 100), 0, survivalCap)

  const [daysSurvived, setDaysSurvived] = useState(0)
  const [energy, setEnergy] = useState(100)
  const [oxygen, setOxygen] = useState(100)
  const [food, setFood] = useState(50)
  const [survivalRate, setSurvivalRate] = useState(initialSurvivalRate)
  const [status, setStatus] = useState('ongoing')
  const [eventMessage, setEventMessage] = useState(null)
  const eventTimeoutRef = useRef(null)

  if (!planet) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <GlassPanel className="p-8">
          <p className="text-slate-300">시뮬레이터 대상 행성 데이터를 불러올 수 없습니다.</p>
          <NeonButton className="mt-6" onClick={onExit}>
            허브로 돌아가기
          </NeonButton>
        </GlassPanel>
      </div>
    )
  }

  function showEvent(message) {
    setEventMessage(message)
    window.clearTimeout(eventTimeoutRef.current)
    eventTimeoutRef.current = window.setTimeout(() => setEventMessage(null), 2600)
  }

  function resolveTurn({ energyDelta = 0, oxygenDelta = 0, foodDelta = 0, survivalDelta = 0, message, advanceDay = false }) {
    if (status !== 'ongoing') return

    const nextEnergy = clamp(energy + energyDelta)
    const nextOxygen = clamp(oxygen + oxygenDelta)
    const nextFood = clamp(food + foodDelta)
    const nextSurvivalRate = clamp(survivalRate + survivalDelta, 0, survivalCap)
    const nextDays = advanceDay ? daysSurvived + 1 : daysSurvived

    setEnergy(nextEnergy)
    setOxygen(nextOxygen)
    setFood(nextFood)
    setSurvivalRate(nextSurvivalRate)
    if (advanceDay) setDaysSurvived(nextDays)
    if (message) showEvent(message)

    const resourcesHealthy = nextOxygen >= SURVIVAL_MIN_RESOURCE && nextFood >= SURVIVAL_MIN_RESOURCE
    const confidenceReached = nextSurvivalRate >= SUCCESS_RATE_THRESHOLD

    if (nextOxygen <= 0 || nextFood <= 0 || nextEnergy <= 0) {
      setStatus('failure')
    } else if (nextDays >= MAX_DAYS) {
      setStatus(confidenceReached && resourcesHealthy ? 'success' : 'failure')
    } else if (confidenceReached && resourcesHealthy) {
      setStatus('success')
    }
  }

  function handleBuild() {
    resolveTurn({
      energyDelta: -15,
      foodDelta: 20,
      survivalDelta: 5,
      message: '태양광 패널 및 온실 가동 완료 — 에너지 -15% · 식량 +20 · 구조 확률 +5%',
    })
  }

  function handleBioEngineering() {
    resolveTurn({
      foodDelta: -10,
      oxygenDelta: 15,
      survivalDelta: 8,
      message: '외계 미생물 유전자 개량 완료 — 식량 -10 · 산소 +15% · 구조 확률 +8%',
    })
  }

  function handleExploration() {
    resolveTurn({
      oxygenDelta: -10,
      energyDelta: -10,
      survivalDelta: 10,
      message: '행성 표면 자원 채굴 완료 — 산소/에너지 각 -10% · 구조 확률 +10%',
    })
  }

  function handleAdvanceDay() {
    if (status !== 'ongoing') return
    const env = getPlanetSeverity(planet.id)
    const hazardSeverity = 1 + (planet.specs.hazard?.length ?? 0) * 0.08
    const cumulativePressure = 1 + daysSurvived * 0.25
    // 미확정 관측 데이터(케플러-22b·TRAPPIST-1e 등)일수록 변수 폭이 커져 예측 불가능성이 커진다
    const volatility = env.confidence === 'unknown' ? 1.5 : 1

    const atmosphereRadiation = ((env.atmosphere + env.radiation) / 2) * hazardSeverity * cumulativePressure
    const temperatureRadiation = ((env.temperature + env.radiation) / 2) * hazardSeverity * cumulativePressure
    const gravityTemperature = ((env.gravity + env.temperature) / 2) * cumulativePressure

    const oxygenLoss = Math.round((8 + Math.random() * 12 * volatility) * atmosphereRadiation)
    const foodLoss = Math.round((8 + Math.random() * 12 * volatility) * temperatureRadiation)
    const energyLoss = Math.round((4 + Math.random() * 6 * volatility) * gravityTemperature)

    resolveTurn({
      oxygenDelta: -oxygenLoss,
      foodDelta: -foodLoss,
      energyDelta: -energyLoss,
      message: `DAY ${daysSurvived + 1} 경과 — ${planet.name}의 환경 위협이 누적되며 산소 -${oxygenLoss}% · 식량 -${foodLoss} · 에너지 -${energyLoss} 소모${
        env.confidence === 'unknown' ? ' (미확인 데이터로 인한 예측 불가 변수 발생)' : ''
      }`,
      advanceDay: true,
    })
  }

  function handleRetry() {
    setDaysSurvived(0)
    setEnergy(100)
    setOxygen(100)
    setFood(50)
    setSurvivalRate(initialSurvivalRate)
    setStatus('ongoing')
    setEventMessage(null)
  }

  if (status !== 'ongoing') {
    const success = status === 'success'
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <GlassPanel
          className={`max-w-lg p-8 sm:p-10 ${success ? 'border-emerald-400/40 shadow-glow-lg' : 'border-rose-400/40'}`}
        >
          <p className="font-mono text-xs tracking-[0.4em] text-slate-400">MISSION STATUS</p>
          <h2
            className={`mt-3 font-display text-2xl font-black sm:text-3xl ${
              success ? 'text-glow text-emerald-300' : 'text-rose-300'
            }`}
          >
            {success ? '행성 개척 성공! 인류의 새로운 요람 확정' : '통신 두절 - 생체 신호 정지'}
          </h2>
          <p className="mt-4 font-mono text-sm text-slate-300">
            DAY {daysSurvived} · 구조 확률 {survivalRate}%
          </p>
          {!success && feasibility === 'impossible' && (
            <p className="mt-3 font-body text-xs leading-relaxed text-slate-400">
              {planet.name}은 실측 대기압·온도·방사선 수치상 현재 공학으로는 개방형 장기 생존이 불가능한 것으로
              평가되는 환경입니다. 이 시뮬레이션 결과는 실제 관측 데이터를 반영한 것입니다.
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {success ? (
              <NeonButton className="flex-1" onClick={onExit}>
                허브로 귀환하기
              </NeonButton>
            ) : (
              <>
                <NeonButton variant="ghost" className="flex-1" onClick={handleRetry}>
                  재도전하기 (Retry)
                </NeonButton>
                <NeonButton className="flex-1" onClick={onExit}>
                  허브로 돌아가기
                </NeonButton>
              </>
            )}
          </div>
        </GlassPanel>
      </div>
    )
  }

  const actions = [
    {
      id: 'build',
      title: '[건축 PROTOCOL]',
      subtitle: '태양광 패널 및 온실 가동',
      effect: '에너지 -15% · 식량 +20 · 구조 확률 +5%',
      onRun: handleBuild,
    },
    {
      id: 'bio',
      title: '[생명공학 PROTOCOL]',
      subtitle: '외계 미생물 유전자 개량',
      effect: '식량 -10 · 산소 +15% · 구조 확률 +8%',
      onRun: handleBioEngineering,
    },
    {
      id: 'explore',
      title: '[탐사 PROTOCOL]',
      subtitle: '행성 표면 자원 채굴',
      effect: '산소/에너지 각 -10% · 구조 확률 +10%',
      onRun: handleExploration,
    },
  ]

  return (
    <div className="relative min-h-screen px-4 py-10 sm:px-8 lg:px-16">
      <p className="font-mono text-xs tracking-[0.4em] text-cyan-400/70">
        TIER {planet.tier} SURVIVAL SIMULATION — {planet.name}
      </p>
      <h1 className="text-glow mt-1 font-display text-2xl font-black text-cyan-100 sm:text-3xl">
        생존 시뮬레이터
      </h1>

      {feasibility === 'impossible' && (
        <div className="mt-4 max-w-xl rounded-xl border border-rose-400/30 bg-rose-950/20 p-3">
          <p className="font-mono text-[11px] leading-relaxed text-rose-300/90">
            ⚠ 실측 데이터 기준: {planet.name}은 현재 알려진 어떤 공학으로도 개방형 장기 유인 생존이 사실상 불가능한
            환경입니다. 구조 확률은 최대 {survivalCap}%까지만 오를 수 있습니다.
          </p>
        </div>
      )}
      {feasibility === 'unknown' && (
        <div className="mt-4 max-w-xl rounded-xl border border-slate-400/30 bg-slate-950/30 p-3">
          <p className="font-mono text-[11px] leading-relaxed text-slate-400">
            ⚠ 데이터 공백: {planet.name}의 대기·질량 등 핵심 조건이 아직 확인되지 않아, 생존 가능성 자체가 미지수입니다.
          </p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatGauge label="ENERGY" value={energy} />
        <StatGauge label="OXYGEN" value={oxygen} />
        <StatGauge label="FOOD" value={food} />
      </div>

      <GlassPanel className="mt-4 p-4 text-center">
        <p className="font-mono text-xs tracking-widest text-slate-400">구조 확률 STRUCTURE CONFIDENCE</p>
        <p className={`mt-1 font-mono text-3xl font-bold ${gaugeTone(survivalRate).text}`}>{survivalRate}%</p>
        <p className="mt-1 font-mono text-xs text-slate-500">
          DAY {daysSurvived} / {MAX_DAYS}
        </p>
        <p className="mt-2 font-mono text-[11px] text-amber-400/70">
          ※ 산소·식량이 {SURVIVAL_MIN_RESOURCE}% 이상 유지되어야 최종 생존 판정
        </p>
      </GlassPanel>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {actions.map((action) => (
          <GlassPanel
            key={action.id}
            as="button"
            onClick={action.onRun}
            className="rounded-2xl p-5 text-left transition-all hover:border-cyan-300/50 hover:shadow-glow-lg"
          >
            <p className="font-mono text-sm font-bold text-cyan-300">{action.title}</p>
            <p className="mt-1 font-body text-sm text-slate-200">{action.subtitle}</p>
            <p className="mt-2 font-mono text-xs text-slate-500">{action.effect}</p>
          </GlassPanel>
        ))}

        <GlassPanel
          as="button"
          onClick={handleAdvanceDay}
          className="rounded-2xl border-blue-400/20 p-5 text-left transition-all hover:border-blue-300/60 hover:shadow-glow-lg sm:col-span-2"
        >
          <p className="font-mono text-sm font-bold text-blue-300">[턴 진행]</p>
          <p className="mt-1 font-body text-sm text-slate-200">다음 날로 생존 유지 (Advance 1 Day)</p>
          <p className="mt-2 font-mono text-xs text-slate-500">
            생존 일수 +1일 · 행성의 실측 대기·온도·방사선 데이터에 비례해 산소·식량·에너지가 날마다 더 가혹하게 누적 소모
          </p>
        </GlassPanel>
      </div>

      <ActionToast message={eventMessage} />
    </div>
  )
}
