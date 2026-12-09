// As props definem o texto e o conteúdo interno do cartão.
export default function Card({ titulo, descricao, children }) {
  return (
    <article>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      {children}
    </article>
  )
}
