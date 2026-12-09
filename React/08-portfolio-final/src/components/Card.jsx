// Um cartão reúne a descrição e os links de cada projeto.
export default function Card({ titulo, descricao, children, nivel = 2 }) {
  const Titulo = nivel === 3 ? 'h3' : 'h2'
  return (
    <article className="min-w-0 space-y-3 rounded-xl border border-stone-300 bg-white p-5 dark:border-stone-700 dark:bg-stone-900">
      <Titulo className="break-words text-xl font-semibold">{titulo}</Titulo>
      <p className="break-words text-stone-700 dark:text-stone-300">{descricao}</p>
      {children}
    </article>
  )
}
