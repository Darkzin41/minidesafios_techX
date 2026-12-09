// Consulta somente repositórios públicos, sem login nem chave de API.
export async function listarRepositorios(signal) {
  const resposta = await fetch('https://api.github.com/users/Darkzin41/repos?sort=updated&per_page=6', { signal })
  if (!resposta.ok) throw new Error(`GitHub respondeu com HTTP ${resposta.status}`)
  return resposta.json()
}
