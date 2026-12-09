// Botão reutilizável com estilo e foco consistentes.
export default function Button({ children, ...props }) {
  return (
    <button type="button" {...props} className="rounded-full border border-stone-400 px-3 py-2 text-sm font-medium hover:bg-stone-200 dark:border-stone-500 dark:hover:bg-stone-800">
      {children}
    </button>
  )
}
