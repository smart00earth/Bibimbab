import NeonButton from '../ui/NeonButton'

const CRISIS_STATS = [
  { label: '해수면 상승률', value: '+250%', note: '산업화 이전 대비 급증 추세' },
  { label: '인류에게 남은 시간', value: '100년', note: '현재 온난화 속도 기준 추정치' },
  { label: '성층권 오존층', value: '파괴 진행 중', note: '자외선·방사선 차단 기능 약화' },
]

export default function IntroStage({ onEnter }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="glass-panel mb-8 max-w-2xl animate-pulse-slow border-rose-500/40 px-6 py-4 shadow-glow-lg">
        <p className="font-display text-[11px] tracking-[0.35em] text-amber-400/90">
          ⚠ GLOBAL EMERGENCY BROADCAST
        </p>
        <p className="text-glow-danger mt-2 font-display text-base font-black leading-snug text-rose-300 sm:text-xl">
          지구 온난화 및 기후 위기로 성층권 파괴 및 해수면 상승률 250% 돌파.
          <br />
          인류에게 남은 시간은 단 100년.
        </p>
      </div>

      <div className="mb-10 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
        {CRISIS_STATS.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-rose-400/20 bg-black/40 p-4">
            <p className="font-display text-[10px] tracking-widest text-rose-400/60">{stat.label}</p>
            <p className="mt-1 font-display text-2xl font-black text-rose-200">{stat.value}</p>
            <p className="mt-1 font-body text-[11px] text-slate-500">{stat.note}</p>
          </div>
        ))}
      </div>

      <p className="mb-4 font-display text-xs tracking-[0.4em] text-cyan-400/80">
        EARTH CRISIS REPORT
      </p>
      <h1 className="text-glow max-w-4xl font-display text-4xl font-black leading-tight text-cyan-100 sm:text-6xl">
        지구가 버틸 수 있는 시간은
        <span className="mt-2 block text-2xl font-bold text-cyan-300/80 sm:text-3xl">
          이제 얼마 남지 않았다
        </span>
      </h1>

      <p className="mt-8 max-w-2xl font-body text-lg font-bold text-cyan-100 sm:text-xl">
        그렇다면 우리는, 다른 행성에서 살아남을 수 있을까?
      </p>
      <p className="mt-4 max-w-2xl font-body text-sm text-slate-400 sm:text-base">
        화성의 붉은 흙 위에서, 목성의 구름 속에서, 얼음으로 뒤덮인 유로파에서. NASA와 JWST가 실제로 관측한 중력·대기·온도 데이터를 바탕으로, 태양계 안팎 천체들이 정말 인간이 살 수 있는 곳인지 하나씩 확인해본다.
      </p>
      <NeonButton onClick={onEnter} className="mt-12 px-10 py-4 text-lg">
        행성 생존 가능성 살펴보기
      </NeonButton>
    </div>
  )
}
