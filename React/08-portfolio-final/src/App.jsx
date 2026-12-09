import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projetos from './pages/Projetos.jsx'
import Sobre from './pages/Sobre.jsx'

// O contexto envolve o layout e todas as páginas do portfólio.
export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projetos />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<h1 className="text-3xl font-bold">Página não encontrada</h1>} />
          </Route>
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  )
}
