export default function ActionToast({ message }) {
  if (!message) return null

  return (
    <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 animate-pulse-slow">
      <div className="glass-panel flex items-center gap-2 px-5 py-3 text-sm text-cyan-200">
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        {message}
      </div>
    </div>
  )
}
