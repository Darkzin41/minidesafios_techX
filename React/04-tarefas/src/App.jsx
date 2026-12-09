import { useEffect, useState } from 'react'
import Formulario from './components/Formulario.jsx'
import Lista from './components/Lista.jsx'

// A lista fica no pai para ser compartilhada entre os dois filhos.
export default function App() {
  const [tarefas, setTarefas] = useState([])
  const [segundos, setSegundos] = useState(0)
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length
  const resumo = pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`

  useEffect(() => {
    document.title = resumo
  }, [resumo])

  useEffect(() => {
    const inicio = Date.now()
    const timer = setInterval(() => setSegundos(Math.floor((Date.now() - inicio) / 1000)), 1000)
    // Encerra o intervalo quando o componente sai da tela.
    return () => clearInterval(timer)
  }, [])

  function adicionar(titulo) {
    const tarefa = { id: crypto.randomUUID(), titulo, concluida: false }
    setTarefas((lista) => [...lista, tarefa])
  }

  function alternar(id) {
    setTarefas((lista) => lista.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
    ))
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10 text-slate-900">
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">Gerenciador de tarefas</h1>
        <p className="text-slate-700">{resumo} · Página aberta há {segundos} s</p>
        <Formulario adicionar={adicionar} />
        <Lista tarefas={tarefas} alternar={alternar} />
      </div>
    </main>
  )
}
