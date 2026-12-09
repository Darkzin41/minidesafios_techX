import { useEffect, useRef, useState } from 'react'
import { buscarPokemon } from './api.js'
import CardPokemon from './components/CardPokemon.jsx'

const estadoInicial = { status: 'vazio', pokemon: null }

export default function App() {
  const [consulta, setConsulta] = useState('')
  const [resultado, setResultado] = useState(estadoInicial)
  const pedido = useRef(null)

  // A montagem carrega um exemplo. Já o formulário busca no evento submit.
  useEffect(() => {
    executarBusca('pikachu')
    return () => pedido.current?.abort()

    async function executarBusca(nome) {
      const controle = new AbortController()
      pedido.current = controle
      setResultado({ status: 'carregando' })
      await atualizarResultado(nome, controle, setResultado)
    }
  }, [])

  async function enviar(event) {
    event.preventDefault()
    pedido.current?.abort()
    const nome = consulta.trim().toLowerCase()
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(nome)) {
      setResultado({ status: 'invalido' })
      return
    }
    const controle = new AbortController()
    pedido.current = controle
    setResultado({ status: 'carregando' })
    await atualizarResultado(nome, controle, setResultado)
  }

  function limpar() {
    pedido.current?.abort()
    setConsulta('')
    setResultado(estadoInicial)
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10 text-slate-900">
      <div className="mx-auto max-w-xl space-y-5">
        <h1 className="text-3xl font-bold">Busca de Pokémon</h1>
        <form onSubmit={enviar} className="space-y-2">
          <label htmlFor="consulta" className="block font-medium">Nome ou número do Pokémon</label>
          <div className="flex flex-wrap gap-2">
            <input id="consulta" value={consulta} onChange={(event) => setConsulta(event.target.value)} placeholder="Ex.: bulbasaur"
              aria-invalid={resultado.status === 'invalido'} maxLength={60} className="min-w-0 flex-1 rounded border border-slate-400 px-3 py-2" />
            <button className="rounded bg-teal-700 px-4 py-2 font-medium text-white">Buscar</button>
            <button type="button" onClick={limpar} className="rounded border border-slate-400 bg-white px-4 py-2">Limpar</button>
          </div>
        </form>
        <div aria-live="polite" aria-busy={resultado.status === 'carregando'}>
          {resultado.status === 'carregando' && <p>Buscando na PokéAPI…</p>}
          {resultado.status === 'vazio' && <p>Digite um nome ou número para buscar.</p>}
          {resultado.status === 'invalido' && <p className="text-red-700">Digite um nome sem espaços ou um número válido.</p>}
          {resultado.status === 'erro' && <p className="text-red-700">Não foi possível consultar a PokéAPI. Tente novamente.</p>}
          {resultado.status === 'ausente' && <p className="rounded-xl bg-amber-100 p-4 text-amber-950">Pokémon não encontrado. Use Limpar para reiniciar a busca.</p>}
          {resultado.status === 'sucesso' && <CardPokemon pokemon={resultado.pokemon} />}
        </div>
      </div>
    </main>
  )
}

// Uma resposta cancelada jamais sobrescreve o estado de uma busca mais nova.
async function atualizarResultado(nome, controle, setResultado) {
  try {
    const pokemon = await buscarPokemon(nome, controle.signal)
    if (!controle.signal.aborted) {
      setResultado(pokemon ? { status: 'sucesso', pokemon } : { status: 'ausente' })
    }
  } catch {
    if (!controle.signal.aborted) setResultado({ status: 'erro' })
  }
}
