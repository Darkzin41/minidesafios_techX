// O rótulo fica associado ao campo e a variante altera a borda.
const estilos = {
  default: 'border-slate-400',
  invalid: 'border-red-600',
}

export default function Input({ id, label, variant = 'default', ...props }) {
  return (
    <label htmlFor={id} className="block space-y-1 text-sm font-medium">
      <span>{label}</span>
      <input {...props} id={id} aria-invalid={variant === 'invalid'} className={`block w-full rounded-md border px-3 py-2 ${estilos[variant] ?? estilos.default}`} />
    </label>
  )
}
