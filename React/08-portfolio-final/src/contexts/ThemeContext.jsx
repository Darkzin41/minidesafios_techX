import { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext(null)
const chaveTema = 'techx-portfolio-tema'

// O tema é compartilhado e a preferência é guardada neste navegador.
export function ThemeProvider({ children }) {
  const [escuro, setEscuro] = useState(() => {
    try {
      return localStorage.getItem(chaveTema) === 'escuro'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', escuro)
    try {
      localStorage.setItem(chaveTema, escuro ? 'escuro' : 'claro')
    } catch {
      // O contexto ainda alterna o tema se o armazenamento estiver bloqueado.
    }
  }, [escuro])

  function alternarTema() {
    setEscuro((valor) => !valor)
  }

  return <ThemeContext.Provider value={{ escuro, alternarTema }}>{children}</ThemeContext.Provider>
}
