// A variante muda simultaneamente as cores de fundo e do texto.
const estilos = {
  success: 'bg-emerald-100 text-emerald-950',
  error: 'bg-red-100 text-red-950',
  warning: 'bg-amber-100 text-amber-950',
}

export default function Alert({ variant = 'warning', children }) {
  return <p className={`rounded-md px-4 py-3 ${estilos[variant] ?? estilos.warning}`}>{children}</p>
}
