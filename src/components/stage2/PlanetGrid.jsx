import PlanetCard from './PlanetCard'

export default function PlanetGrid({ planets, onSelect }) {
  if (planets.length === 0) {
    return <p className="text-sm text-slate-500">이 티어에는 등록된 천체가 없습니다.</p>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {planets.map((planet) => (
        <PlanetCard key={planet.id} planet={planet} onSelect={onSelect} />
      ))}
    </div>
  )
}
