import { useState } from 'react'

// Preços em centavos mantêm a soma inteira até a formatação do total.
const produtos = [
  { id: 1, nome: 'Caderno', preco: 1800 },
  { id: 2, nome: 'Caneta', preco: 450 },
  { id: 3, nome: 'Estojo', preco: 2500 },
]
const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const formatar = (centavos) => reais.format(centavos / 100)

export default function App() {
  const [contador, setContador] = useState(0)
  const [carrinho, setCarrinho] = useState([])
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [adicionado, setAdicionado] = useState(null)
  const total = carrinho.reduce((soma, item) => soma + item.preco, 0)

  function adicionar(produto) {
    const item = { ...produto, linha: crypto.randomUUID() }
    setCarrinho((itens) => [...itens, item])
    setAdicionado(produto.id)
    setMensagem('')
  }

  // A chave da linha identifica uma unidade, inclusive quando há produtos repetidos.
  function remover(linha) {
    setCarrinho((itens) => {
      const indice = itens.findIndex((item) => item.linha === linha)
      if (indice === -1) return itens
      return [...itens.slice(0, indice), ...itens.slice(indice + 1)]
    })
    setAdicionado(null)
    setMensagem('')
  }

  function concluir(event) {
    event.preventDefault()
    setMensagem('')
    setErro(!nome.trim())
    if (!nome.trim()) return
    if (!carrinho.length) {
      setMensagem('Adicione pelo menos um produto.')
      return
    }
    setMensagem(`Pedido de ${nome.trim()} confirmado!`)
    setCarrinho([])
    setAdicionado(null)
    setNome('')
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-5">
        <h1 className="text-3xl font-bold">Carrinho de compras</h1>
        <section className="rounded-xl bg-white p-5">
          <h2 className="text-xl font-semibold">Contador</h2>
          <button type="button" onClick={() => setContador((valor) => valor + 1)} className="mt-2 rounded bg-slate-100 px-3 py-2">Cliques: {contador}</button>
        </section>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-xl bg-white p-5">
            <h2 className="text-xl font-semibold">Produtos</h2>
            <ul className="mt-2 divide-y">
              {produtos.map((produto) => (
                <li key={produto.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span>{produto.nome} · {formatar(produto.preco)}</span>
                  <button type="button" onClick={() => adicionar(produto)} className={`rounded px-3 py-2 text-sm text-white ${adicionado === produto.id ? 'bg-emerald-700' : 'bg-slate-800'}`}>
                    {adicionado === produto.id ? 'Adicionado' : 'Adicionar'} {produto.nome}
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-4 rounded-xl bg-white p-5">
            <h2 className="text-xl font-semibold">Seu carrinho</h2>
            {carrinho.length === 0 && <p>O carrinho está vazio.</p>}
            <ul className="divide-y">
              {carrinho.map((item) => (
                <li key={item.linha} className="flex justify-between gap-2 py-2">
                  <span>{item.nome} · {formatar(item.preco)}</span>
                  <button type="button" onClick={() => remover(item.linha)} className="text-sm font-medium text-red-700">Remover {item.nome}</button>
                </li>
              ))}
            </ul>
            <p className="font-semibold">Total: {formatar(total)}</p>
            <form noValidate onSubmit={concluir} className="space-y-2">
              <label htmlFor="nome" className="block font-medium">Nome no checkout</label>
              <input id="nome" value={nome} onChange={(event) => { setNome(event.target.value); setErro(false) }}
                aria-invalid={erro} aria-describedby={erro ? 'erro-nome' : undefined}
                className={`w-full rounded border px-3 py-2 ${erro ? 'border-red-600' : 'border-slate-400'}`} />
              {erro && <p id="erro-nome" role="alert" className="text-sm text-red-700">Informe o seu nome.</p>}
              <button className="rounded bg-teal-700 px-4 py-2 font-medium text-white">Finalizar pedido</button>
              <p role="status">{mensagem}</p>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}
