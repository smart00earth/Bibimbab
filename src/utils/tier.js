export const TIERS = [1, 2, 3, 4, 5]

export function groupPlanetsByTier(planets) {
  return TIERS.reduce((acc, tier) => {
    acc[tier] = planets.filter((p) => p.tier === tier)
    return acc
  }, {})
}

export function groupQuizzesByTier(quizzes) {
  return TIERS.reduce((acc, tier) => {
    acc[tier] = quizzes.filter((q) => q.tier === tier)
    return acc
  }, {})
}

export function esiTone(esi) {
  if (esi >= 0.7) return { text: 'text-emerald-300', border: 'border-emerald-400/40', bar: 'bg-emerald-400' }
  if (esi >= 0.4) return { text: 'text-cyan-300', border: 'border-cyan-400/40', bar: 'bg-cyan-400' }
  return { text: 'text-rose-300', border: 'border-rose-400/40', bar: 'bg-rose-400' }
}
