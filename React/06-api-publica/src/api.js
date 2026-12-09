// A busca aceita apenas um nome simples ou um ID da PokéAPI.
export async function buscarPokemon(consulta, signal) {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(consulta)}/`, { signal })
  if (resposta.status === 404) return null
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
  return resposta.json()
}
