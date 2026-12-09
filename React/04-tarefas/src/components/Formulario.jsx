import { useState } from 'react'

// O formulário guarda só o rascunho e avisa o pai após validar o texto.
export default function Formulario({ adicionar }) {
  const [titulo, setTitulo] = useState('')
  const [erro, setErro] = useState(false)

  function enviar(event) {
    event.preventDefault()
    const texto = titulo.trim()
    if (!texto) {
      setErro(true)
      return
    }
    adicionar(texto)
    setTitulo('')
    setErro(false)
  }

  return (
    <form onSubmit={enviar} className="space-y-2 rounded-xl bg-white p-5">
      <label htmlFor="tarefa" className="block text-sm font-semibold">Nova tarefa</label>
      <div className="flex flex-wrap gap-2">
        <input id="tarefa" value={titulo} aria-invalid={erro} aria-describedby={erro ? 'erro-tarefa' : undefined}
          onChange={(event) => { setTitulo(event.target.value); setErro(false) }}
          className="min-w-0 flex-1 rounded border border-slate-400 px-3 py-2" />
        <button className="rounded bg-teal-700 px-4 py-2 font-medium text-white">Adicionar</button>
      </div>
      {erro && <p id="erro-tarefa" role="alert" className="text-sm text-red-700">Digite o nome da tarefa.</p>}
    </form>
  )
}
