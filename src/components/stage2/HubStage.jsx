import { useState } from 'react'
import { usePlanetsData } from '../../hooks/usePlanetsData'
import TierTabs from './TierTabs'
import PlanetGrid from './PlanetGrid'
import PlanetDetailModal from './PlanetDetailModal'

export default function HubStage({ unlockedTier, onStartQuiz, onStartSimulator }) {
  const { planetsByTier } = usePlanetsData()
  const [activeTier, setActiveTier] = useState(1)
  const [selectedPlanet, setSelectedPlanet] = useState(null)

  function handleStartQuiz(planet) {
    setSelectedPlanet(null)
    onStartQuiz(planet)
  }

  function handleStartSimulator(planet) {
    setSelectedPlanet(null)
    onStartSimulator(planet)
  }

  return (
    <div className="relative min-h-screen px-4 py-10 sm:px-8 lg:px-16">
      <header className="mb-8">
        <p className="font-display text-xs tracking-[0.4em] text-cyan-400/70">EXPEDITION HUB</p>
        <h1 className="text-glow mt-1 font-display text-2xl font-black text-cyan-100 sm:text-3xl">
          행성 탐사 허브
        </h1>
      </header>

      <TierTabs activeTier={activeTier} unlockedTier={unlockedTier} onSelect={setActiveTier} />

      <main className="mt-8">
        <PlanetGrid planets={planetsByTier[activeTier] ?? []} onSelect={setSelectedPlanet} />
      </main>

      <PlanetDetailModal
        planet={selectedPlanet}
        onClose={() => setSelectedPlanet(null)}
        onStartQuiz={handleStartQuiz}
        onStartSimulator={handleStartSimulator}
      />
    </div>
  )
}
