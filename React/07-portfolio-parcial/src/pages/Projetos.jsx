import { useEffect, useState } from 'react'
import Card from '../components/Card.jsx'
import { listarRepositorios } from '../services/api.js'

// Carrega os projetos ao entrar na rota e cancela a consulta ao sair.
export default function Projetos() {
  const [projetos, setProjetos] = useState([])
  const [status, setStatus] = useState('carregando')

  useEffect(() => {
    const controle = new AbortController()

    async function carregar() {
      try {
        const repositorios = await listarRepositorios(controle.signal)
        if (controle.signal.aborted) return
        setProjetos(repositorios)
        setStatus('pronto')
      } catch {
        if (!controle.signal.aborted) setStatus('erro')
      }
    }

    carregar()
    return () => controle.abort()
  }, [])

  return (
    <section>
      <h1 className="font-serif text-4xl">Projetos no GitHub</h1>
      <p className="mb-6 mt-3 text-stone-700 dark:text-stone-300">Repositórios públicos mais recentes do meu perfil.</p>
      <div aria-live="polite">
        {status === 'carregando' && <p>Carregando repositórios…</p>}
        {status === 'erro' && <p>O GitHub está indisponível no momento. <a className="underline" href="https://github.com/Darkzin41?tab=repositories">Abrir o perfil</a>.</p>}
        {status === 'pronto' && projetos.length === 0 && <p>Nenhum repositório público encontrado.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {projetos.map((projeto) => (
            <Card key={projeto.id} titulo={projeto.name} descricao={projeto.description || 'Repositório sem descrição.'}>
              <a className="inline-block font-medium text-teal-800 underline dark:text-teal-300"
                href={`https://github.com/Darkzin41/${encodeURIComponent(projeto.name)}`}
                aria-label={`Abrir ${projeto.name} no GitHub`}>Abrir no GitHub</a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
