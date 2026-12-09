// A API informa altura em decímetros e peso em hectogramas.
export default function CardPokemon({ pokemon }) {
  const imagem = pokemon.sprites.front_default
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      {imagem && <img src={imagem} alt={pokemon.name} width="96" height="96" />}
      <h2 className="text-xl font-semibold capitalize">{pokemon.name}</h2>
      <p>Altura: {pokemon.height / 10} m</p>
      <p>Peso: {pokemon.weight / 10} kg</p>
      <p>Tipos: {pokemon.types.map(({ type }) => type.name).join(', ')}</p>
    </article>
  )
}
