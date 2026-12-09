import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

// Apresenta o portfólio e encaminha para a página de projetos.
export default function Home() {
  return (
    <>
      <section className="border-b border-stone-300 pb-10 dark:border-stone-700 sm:pb-14">
        <h1 className="max-w-3xl font-serif text-4xl font-normal leading-tight sm:text-6xl">Portfólio de projetos em React</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700 dark:text-stone-300">Projetos da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas, dos primeiros componentes ao consumo de APIs.</p>
        <Link to="/projetos" className="mt-6 inline-block rounded-md bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 dark:bg-teal-300 dark:text-stone-950 dark:hover:bg-teal-200">Ver projetos</Link>
      </section>
      <section className="pt-9" aria-labelledby="destaques">
        <h2 id="destaques" className="mb-4 font-serif text-3xl">Atividades em destaque</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card nivel={3} titulo="Carrinho de compras" descricao="Gerencia itens, calcula o total e valida o nome no checkout.">
            <a className="font-medium text-teal-800 underline dark:text-teal-300" href="https://github.com/Darkzin41/minidesafios_techX/tree/main/React/03-carrinho">Código do carrinho</a>
          </Card>
          <Card nivel={3} titulo="Busca de Pokémon" descricao="Consulta a PokéAPI e informa falhas de conexão ou buscas sem resultado.">
            <a className="font-medium text-teal-800 underline dark:text-teal-300" href="https://github.com/Darkzin41/minidesafios_techX/tree/main/React/06-api-publica">Código da busca</a>
          </Card>
        </div>
      </section>
    </>
  )
}
