// A lista é estática e a posição distingue até itens com o mesmo texto.
export default function Lista({ itens }) {
  return (
    <ul>
      {itens.map((item, indice) => <li key={indice}>{item}</li>)}
    </ul>
  )
}
