// Cada variante associa o rótulo a uma cor.
const estilos = {
  neutral: 'bg-slate-100 text-slate-800',
  info: 'bg-sky-100 text-sky-900',
}

export default function Badge({ variant = 'neutral', children }) {
  return <span className={`rounded-full px-3 py-1 text-sm ${estilos[variant] ?? estilos.neutral}`}>{children}</span>
}
