import { Link } from 'react-router-dom'

// Apresenta o portfólio e encaminha para a página de projetos.
export default function Home() {
  return (
    <>
      <section className="border-b border-stone-300 pb-10 dark:border-stone-700 sm:pb-14">
        <h1 className="max-w-3xl font-serif text-4xl font-normal leading-tight sm:text-6xl">Portfólio de Ariel Rabelo</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700 dark:text-stone-300">Projeto parcial da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas.</p>
        <Link to="/projetos" className="mt-6 inline-block rounded-md bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 dark:bg-teal-300 dark:text-stone-950 dark:hover:bg-teal-200">Ver projetos</Link>
      </section>
    </>
  )
}
