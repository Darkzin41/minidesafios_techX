import { Link } from 'react-router-dom'

// Link muda de página sem pedir um novo documento ao servidor.
export default function Home() {
  return (
    <>
      <h1 className="mb-3 text-3xl font-bold">Catálogo de livros</h1>
      <p className="mb-5">Explore três obras da literatura brasileira.</p>
      <Link to="/livros" className="font-semibold text-teal-800 underline">Ver livros</Link>
    </>
  )
}
