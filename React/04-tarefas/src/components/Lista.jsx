// O filho exibe o array recebido e encaminha as mudanças ao App.
export default function Lista({ tarefas, alternar }) {
  return (
    <section className="rounded-xl bg-white p-5">
      <h2 className="mb-3 text-xl font-semibold">Minhas tarefas</h2>
      {tarefas.length === 0 && <p>Nenhuma tarefa cadastrada.</p>}
      <ul className="divide-y">
        {tarefas.map((tarefa) => (
          <li key={tarefa.id} className="py-3">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={tarefa.concluida} onChange={() => alternar(tarefa.id)} className="mt-1 h-4 w-4 accent-teal-700" />
              <span className={tarefa.concluida ? 'break-all text-slate-600 line-through' : 'break-all'}>{tarefa.titulo}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}
