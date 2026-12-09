import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'

// O fragmento agrupa cabeçalho, conteúdo e rodapé sem inserir uma div extra.
export default function App() {
  return (
    <>
      <Header titulo="Primeiros passos com React" />
      <main>
        <Card titulo="Componentes e props" descricao="Cada componente cuida de uma parte da interface.">
          <Lista itens={['Criar componentes funcionais', 'Passar dados por props', 'Renderizar listas com JSX']} />
        </Card>
      </main>
      <Footer texto="Desenvolvimento de Interfaces Dinâmicas e Reativas" />
    </>
  )
}
