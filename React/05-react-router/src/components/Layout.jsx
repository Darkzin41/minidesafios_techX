import { NavLink, Outlet, useMatch } from 'react-router-dom'

// NavLink marca a página atual e Outlet recebe cada rota filha.
export default function Layout() {
  const detalhes = useMatch('/item/:id')
  const estiloLink = ({ isActive }) => isActive
    ? 'rounded bg-teal-700 px-3 py-2 font-semibold text-white'
    : 'rounded px-3 py-2 hover:bg-slate-100'

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="fixed inset-x-0 top-0 z-10 border-b border-slate-200 bg-white">
        <nav aria-label="Menu principal" className="mx-auto flex max-w-4xl gap-1 px-4 py-3 sm:gap-3">
          <NavLink to="/" end className={estiloLink}>Início</NavLink>
          <NavLink to="/livros" className={estiloLink}>Listagem</NavLink>
          <NavLink to={detalhes?.pathname ?? '/item/1'} className={estiloLink}>Detalhes</NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-5 pb-10 pt-24"><Outlet /></main>
    </div>
  )
}
