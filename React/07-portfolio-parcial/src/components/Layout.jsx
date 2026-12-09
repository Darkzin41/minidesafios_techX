import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

// As páginas aparecem no Outlet entre o cabeçalho e o rodapé.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-100">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-16"><Outlet /></main>
      <Footer />
    </div>
  )
}
