// As classes completas permitem ao Tailwind localizar todas as variantes.
const estilos = {
  primary: 'bg-teal-700 text-white hover:bg-teal-800',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}

export default function Button({ variant = 'primary', children, ...props }) {
  return (
    <button type="button" {...props} className={`rounded-md px-4 py-2 font-medium ${estilos[variant] ?? estilos.primary}`}>
      {children}
    </button>
  )
}
