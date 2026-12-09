import { Link } from 'react-router-dom'
import { livros } from '../livros.js'

// Cada link usa o identificador do livro para compor a rota dinâmica.
export default function Listagem() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Listagem de livros</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {livros.map((livro) => (
          <li key={livro.id} className="rounded-xl bg-white p-5">
            <Link className="font-semibold text-teal-800 underline" to={`/item/${livro.id}`}>{livro.titulo}</Link>
            <p>{livro.autor}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
