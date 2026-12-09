import { Link, useParams } from 'react-router-dom'
import { livros } from '../livros.js'

// useParams devolve o valor textual de :id na URL.
export default function Detalhes() {
  const { id } = useParams()
  const livro = livros.find((item) => item.id === id)

  return (
    <article className="space-y-3 rounded-xl bg-white p-5">
      <h1 className="text-3xl font-bold">{livro ? livro.titulo : 'Livro não encontrado'}</h1>
      <p className="break-all">ID da URL: {id}</p>
      {livro && <><p>{livro.autor}</p><p>{livro.descricao}</p></>}
      <Link to="/livros" className="inline-block font-semibold text-teal-800 underline">Voltar à listagem</Link>
    </article>
  )
}
