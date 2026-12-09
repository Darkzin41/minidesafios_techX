import { NavLink } from 'react-router-dom'
import Button from './Button.jsx'
import useTema from '../hooks/useTema.js'

// O link ativo permanece destacado e o botão compartilha o tema com o app.
export default function Header() {
  const { escuro, alternarTema } = useTema()
  const link = ({ isActive }) => isActive
    ? 'font-semibold text-teal-800 underline underline-offset-8 dark:text-teal-300'
    : 'hover:underline hover:underline-offset-8'

  return (
    <header className="border-b border-stone-300 dark:border-stone-700">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-5 sm:px-8">
        <NavLink to="/" className="font-serif text-2xl font-bold">Ariel Rabelo</NavLink>
        <nav aria-label="Menu principal" className="order-last flex w-full gap-5 text-sm sm:order-none sm:w-auto sm:text-base">
          <NavLink to="/" end className={link}>Início</NavLink>
          <NavLink to="/projetos" className={link}>Projetos</NavLink>
          <NavLink to="/sobre" className={link}>Sobre</NavLink>
        </nav>
        <Button onClick={alternarTema} aria-pressed={escuro}>{escuro ? 'Tema claro' : 'Tema escuro'}</Button>
      </div>
    </header>
  )
}
