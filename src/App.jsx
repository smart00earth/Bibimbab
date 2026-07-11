import { useState } from 'react'
import IntroStage from './components/stage1/IntroStage'
import HubStage from './components/stage2/HubStage'
import QuizStage from './components/stage3/QuizStage'
import SimulatorStage from './components/stage4/SimulatorStage'
import { usePlanetsData } from './hooks/usePlanetsData'

export default function App() {
  const { quizzesByTier } = usePlanetsData()
  const [stage, setStage] = useState('intro')
  const [unlockedTier, setUnlockedTier] = useState(1)
  const [quizPlanet, setQuizPlanet] = useState(null)
  const [simulatorPlanet, setSimulatorPlanet] = useState(null)

  function handleStartQuiz(planet) {
    setQuizPlanet(planet)
    setStage('quiz')
  }

  function handleStartSimulator(planet) {
    setSimulatorPlanet(planet)
    setStage('simulator')
  }

  function handleUnlockTier(tier) {
    setUnlockedTier((prev) => Math.max(prev, tier + 1))
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-void via-navy-950 to-navy-900">
      <div className="bg-glow-blob -left-32 -top-32 h-96 w-96 bg-blue-600" />
      <div className="bg-glow-blob -right-32 top-1/3 h-[28rem] w-[28rem] bg-cyan-500" />
      <div className="bg-glow-blob bottom-0 left-1/3 h-80 w-80 bg-indigo-600" />

      <div className="relative z-10">
        {stage === 'intro' && <IntroStage onEnter={() => setStage('hub')} />}
        {stage === 'hub' && (
          <HubStage
            unlockedTier={unlockedTier}
            onStartQuiz={handleStartQuiz}
            onStartSimulator={handleStartSimulator}
          />
        )}
        {stage === 'quiz' && (
          <QuizStage
            planet={quizPlanet}
            questions={quizPlanet ? quizzesByTier[quizPlanet.tier] : []}
            onUnlockTier={handleUnlockTier}
            onExit={() => setStage('hub')}
          />
        )}
        {stage === 'simulator' && (
          <SimulatorStage planet={simulatorPlanet} onExit={() => setStage('hub')} />
        )}
      </div>
    </div>
  )
}
