import { useMemo } from 'react'
import planetsData from '../data/planetsData.json'
import { groupPlanetsByTier, groupQuizzesByTier } from '../utils/tier'

export function usePlanetsData() {
  return useMemo(() => {
    const planetsByTier = groupPlanetsByTier(planetsData.planets)
    const quizzesByTier = groupQuizzesByTier(planetsData.tierQuizzes)
    return {
      planets: planetsData.planets,
      tierQuizzes: planetsData.tierQuizzes,
      planetsByTier,
      quizzesByTier,
    }
  }, [])
}
