// Mantém as props da semana anterior e aplica os estilos pelo Tailwind.
export default function Card({ titulo, descricao, children }) {
  return (
    <article className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-semibold">{titulo}</h2>
      {descricao && <p className="text-sm text-slate-600">{descricao}</p>}
      {children}
    </article>
  )
}
