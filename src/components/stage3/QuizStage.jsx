import { useState } from 'react'
import GlassPanel from '../ui/GlassPanel'
import NeonButton from '../ui/NeonButton'

function normalize(str) {
  return String(str).toLowerCase().replace(/\s+/g, '')
}

function isCorrect(question, selectedAnswer) {
  if (selectedAnswer == null || selectedAnswer === '') return false
  if (question.type === 'short_answer') {
    const userNorm = normalize(selectedAnswer)
    const correctNorm = normalize(question.answer)
    if (userNorm.length < 2) return false
    return correctNorm.includes(userNorm) || userNorm.includes(correctNorm)
  }
  return selectedAnswer === question.answer
}

export default function QuizStage({ planet, questions, onUnlockTier, onExit }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  if (!planet || !questions || questions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <GlassPanel className="p-8">
          <p className="text-slate-300">퀴즈 데이터를 불러올 수 없습니다.</p>
          <NeonButton className="mt-6" onClick={onExit}>
            허브로 돌아가기
          </NeonButton>
        </GlassPanel>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const answeredCorrectly = isSubmitted && isCorrect(currentQuestion, selectedAnswer)

  function handleSubmit() {
    if (selectedAnswer == null || selectedAnswer === '') return
    if (isCorrect(currentQuestion, selectedAnswer)) {
      setScore((s) => s + 1)
    }
    setIsSubmitted(true)
  }

  function handleNext() {
    if (currentQuestionIndex + 1 >= questions.length) {
      setIsFinished(true)
      return
    }
    setCurrentQuestionIndex((i) => i + 1)
    setSelectedAnswer(null)
    setIsSubmitted(false)
  }

  function handleRetry() {
    setCurrentQuestionIndex(0)
    setScore(0)
    setSelectedAnswer(null)
    setIsSubmitted(false)
    setIsFinished(false)
  }

  if (isFinished) {
    const passed = score >= 4
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <GlassPanel
          className={`max-w-lg p-8 sm:p-10 ${passed ? 'border-emerald-400/40 shadow-glow-lg' : 'border-rose-400/40'}`}
        >
          <p className="font-display text-xs tracking-[0.4em] text-slate-400">EVALUATION REPORT</p>
          <h2
            className={`mt-3 font-display text-2xl font-black sm:text-3xl ${
              passed ? 'text-glow text-emerald-300' : 'text-rose-300'
            }`}
          >
            {passed ? '티어 클리어! 차세대 항로 가동' : '귀환 불능 - 데이터 신뢰도 부족'}
          </h2>
          <p className="mt-4 font-display text-lg text-slate-200">
            {score} / {questions.length} CORRECT
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {passed ? (
              <NeonButton
                className="flex-1"
                onClick={() => {
                  onUnlockTier(planet.tier)
                  onExit()
                }}
              >
                허브로 돌아가기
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

  function optionTone(opt) {
    if (!isSubmitted) {
      return selectedAnswer === opt
        ? 'border-cyan-300 bg-cyan-400/10 shadow-glow'
        : 'border-cyan-400/20 hover:border-cyan-300/50'
    }
    if (opt === currentQuestion.answer) return 'border-emerald-400/70 bg-emerald-400/10'
    if (opt === selectedAnswer) return 'border-rose-400/70 bg-rose-400/10'
    return 'border-cyan-400/10 opacity-40'
  }

  function renderOptionCard(opt) {
    return (
      <button
        key={opt}
        disabled={isSubmitted}
        onClick={() => setSelectedAnswer(opt)}
        className={`w-full rounded-xl border bg-slate-900/40 px-5 py-4 text-left font-body text-sm text-slate-200 backdrop-blur-md transition-all ${optionTone(
          opt
        )}`}
      >
        {opt}
      </button>
    )
  }

  return (
    <div className="relative min-h-screen px-4 py-10 sm:px-8 lg:px-16">
      <p className="font-display text-xs tracking-[0.4em] text-cyan-400/70">
        TIER {planet.tier} SURVIVAL PROTOCOL EVALUATION
      </p>

      <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full border border-cyan-400/20 bg-black/40">
        <div
          className="h-full bg-cyan-400 shadow-glow transition-all"
          style={{ width: `${(currentQuestionIndex / questions.length) * 100}%` }}
        />
      </div>
      <p className="mt-1 font-display text-xs text-cyan-300/70">
        {currentQuestionIndex + 1} / {questions.length} QUEST
      </p>

      <GlassPanel className="mx-auto mt-8 max-w-2xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold leading-snug text-cyan-100 sm:text-2xl">
          {currentQuestion.question}
        </h2>

        <div className="mt-6">
          {currentQuestion.type === 'multiple_choice' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => renderOptionCard(opt))}
            </div>
          )}
          {currentQuestion.type === 'ox' && (
            <div className="grid grid-cols-2 gap-3">{['O', 'X'].map((opt) => renderOptionCard(opt))}</div>
          )}
          {currentQuestion.type === 'short_answer' && (
            <input
              type="text"
              value={selectedAnswer ?? ''}
              onChange={(e) => !isSubmitted && setSelectedAnswer(e.target.value)}
              disabled={isSubmitted}
              placeholder="답을 입력하세요"
              className="w-full rounded-xl border border-cyan-400/30 bg-black/40 px-4 py-3 font-body text-cyan-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none disabled:opacity-70"
            />
          )}
        </div>

        {isSubmitted && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              answeredCorrectly ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-rose-400/40 bg-rose-400/10'
            }`}
          >
            <p className={`font-display text-sm font-bold ${answeredCorrectly ? 'text-emerald-300' : 'text-rose-300'}`}>
              {answeredCorrectly ? '✓ 정답 확인' : '✗ 오답'}
            </p>
            <p className="mt-1 text-xs text-slate-400">정답: {currentQuestion.answer}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-7">
          {!isSubmitted ? (
            <NeonButton
              className="w-full"
              disabled={selectedAnswer == null || selectedAnswer === ''}
              onClick={handleSubmit}
            >
              답안 제출 (Submit Transmit)
            </NeonButton>
          ) : (
            <NeonButton className="w-full" onClick={handleNext}>
              {currentQuestionIndex + 1 >= questions.length ? '결과 확인' : '다음 문항 →'}
            </NeonButton>
          )}
        </div>
      </GlassPanel>
    </div>
  )
}
