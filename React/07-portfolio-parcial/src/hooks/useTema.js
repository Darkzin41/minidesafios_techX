import { useContext } from 'react'
import { ThemeContext } from '../contexts/ThemeContext.jsx'

// O cabeçalho consulta o contexto pelo mesmo hook em todas as páginas.
export default function useTema() {
  return useContext(ThemeContext)
}
