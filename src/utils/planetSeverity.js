// 실측 물리량을 실제 인체 생존 한계값과 대조해 도출한 생존 난이도 계수.
// 1.0 = 지구 기준선, 값이 높을수록 해당 요소로 인한 생존 압박이 크다.
//
// 앵커 기준값(자료조사 결과):
// - 대기압: 암스트롱 한계 6.3kPa(0.062atm) 이하면 체액이 끓는다 — 화성(0.6kPa)·달(사실상 진공)은 이 한계 아래
// - 방사선: 급성 장애 시작 0.5~1Sv, LD50 약 3.5Sv, 수시간 내 치사 5~20Sv — 유로파 표면(~5.4Sv/일)은 치사 구간
// - 온도: 근미래 냉난방 우주복 기준 지속 노출 한계 약 -150°C~+120°C — 금성(465°C)·수성 주간(427°C)은 이 범위 밖
// - 중력: 저중력(달 0.166g) 장기 골밀도 손실 등은 아직 실측 데이터가 없는 영역
//
// feasibility: 위 실측치 기준 "개방형 장기 유인 생존이 현실적으로 가능한가"에 대한 결론
//   feasible   = 근미래 공학으로 실현 가능 (예: 타이탄)
//   marginal   = 극한이지만 완전 밀폐/차폐 공학으로는 이론상 가능
//   impossible = 현재 알려진 어떤 재질·공학으로도 개방형 장기 생존이 사실상 불가능
//   unknown    = 핵심 관측 데이터 자체가 없어 판단 불가
export const PLANET_SEVERITY = {
  moon: { gravity: 1.3, atmosphere: 1.7, temperature: 1.5, radiation: 1.3, confidence: 'confirmed', feasibility: 'marginal' },
  mars: { gravity: 1.15, atmosphere: 1.7, temperature: 1.3, radiation: 1.3, confidence: 'confirmed', feasibility: 'marginal' },
  mercury: { gravity: 1.15, atmosphere: 2.0, temperature: 2.4, radiation: 1.6, confidence: 'confirmed', feasibility: 'impossible' },
  venus: { gravity: 1.0, atmosphere: 2.6, temperature: 2.6, radiation: 1.0, confidence: 'confirmed', feasibility: 'impossible' },
  jupiter: { gravity: 1.6, atmosphere: 2.4, temperature: 1.6, radiation: 2.6, confidence: 'confirmed', feasibility: 'impossible' },
  saturn: { gravity: 1.1, atmosphere: 2.3, temperature: 1.9, radiation: 1.8, confidence: 'confirmed', feasibility: 'impossible' },
  uranus: { gravity: 1.0, atmosphere: 2.0, temperature: 2.1, radiation: 1.3, confidence: 'confirmed', feasibility: 'marginal' },
  neptune: { gravity: 1.05, atmosphere: 2.2, temperature: 2.0, radiation: 1.3, confidence: 'confirmed', feasibility: 'marginal' },
  europa: { gravity: 1.25, atmosphere: 1.8, temperature: 1.9, radiation: 2.7, confidence: 'confirmed', feasibility: 'impossible' },
  titan: { gravity: 1.2, atmosphere: 1.05, temperature: 1.6, radiation: 1.0, confidence: 'confirmed', feasibility: 'feasible' },
  'kepler-22b': { gravity: 1.1, atmosphere: 1.4, temperature: 1.0, radiation: 1.0, confidence: 'unknown', feasibility: 'unknown' },
  'trappist-1e': { gravity: 0.95, atmosphere: 1.3, temperature: 1.1, radiation: 1.5, confidence: 'unknown', feasibility: 'unknown' },
}

const DEFAULT_SEVERITY = {
  gravity: 1,
  atmosphere: 1,
  temperature: 1,
  radiation: 1,
  confidence: 'confirmed',
  feasibility: 'unknown',
}

// impossible 등급은 아무리 자원을 관리해도 '구조 확률'이 성공 임계치(90%)에 도달하지 못하도록 상한을 둔다.
// 실제로 현재 공학으로는 열림·개방형 장기 생존이 불가능하다는 결론을 게임 메커니즘으로 정직하게 반영하기 위함.
export const FEASIBILITY_SURVIVAL_CAP = {
  feasible: 100,
  marginal: 100,
  impossible: 55,
  unknown: 100,
}

export function getPlanetSeverity(planetId) {
  return PLANET_SEVERITY[planetId] ?? DEFAULT_SEVERITY
}
