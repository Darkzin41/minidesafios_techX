import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Listagem from './pages/Listagem.jsx'
import Detalhes from './pages/Detalhes.jsx'

// As páginas compartilham o menu fixo definido no Layout.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="livros" element={<Listagem />} />
          <Route path="item/:id" element={<Detalhes />} />
          <Route path="*" element={<><h1 className="text-2xl font-bold">Página não encontrada</h1><Link to="/" className="underline">Voltar ao início</Link></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
