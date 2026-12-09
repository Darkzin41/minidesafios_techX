import { useState } from 'react'
import Alert from './components/Alert.jsx'
import Badge from './components/Badge.jsx'
import Button from './components/Button.jsx'
import Card from './components/Card.jsx'
import Input from './components/Input.jsx'

// A vitrine demonstra a mesma interface com props diferentes.
export default function App() {
  const [nome, setNome] = useState('')
  const [mensagem, setMensagem] = useState('')

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-10">
        <h1 className="text-3xl font-bold">Biblioteca de componentes</h1>
        <Card titulo="Botões e campos" descricao="Preencha o campo e experimente as duas ações.">
          <Input id="nome" label="Nome" value={nome} onChange={(event) => setNome(event.target.value)} />
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => setMensagem(nome.trim() ? `Nome registrado: ${nome.trim()}` : 'Preencha o nome.')}>Registrar</Button>
            <Button variant="danger" onClick={() => { setNome(''); setMensagem('Campo limpo.') }}>Limpar</Button>
          </div>
          <p role="status">{mensagem}</p>
        </Card>
        <Card titulo="Badges e estado do campo">
          <div className="flex gap-2"><Badge>Neutro</Badge><Badge variant="info">Informação</Badge></div>
          <Input id="exemplo" label="Exemplo de campo inválido" variant="invalid" placeholder="Campo obrigatório" />
        </Card>
        <Card titulo="Alertas">
          <Alert variant="success">Sucesso: a ação foi concluída.</Alert>
          <Alert variant="error">Erro: a ação falhou.</Alert>
          <Alert variant="warning">Atenção: revise os dados.</Alert>
        </Card>
      </div>
    </main>
  )
}
