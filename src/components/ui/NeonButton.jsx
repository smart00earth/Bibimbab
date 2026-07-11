const VARIANTS = {
  primary:
    'bg-cyan-400/90 text-black hover:bg-cyan-300 shadow-glow hover:shadow-glow-lg border border-cyan-300/60',
  ghost:
    'bg-transparent text-cyan-300 border border-cyan-400/40 hover:bg-cyan-400/10 hover:border-cyan-300',
}

export default function NeonButton({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`font-display font-bold tracking-wide rounded-xl px-6 py-3 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:bg-cyan-400/90 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
