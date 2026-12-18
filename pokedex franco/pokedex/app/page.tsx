'use cache'

import PokemonList from './ui/pokemon-list'

export default async function Page() {
  const data = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
  const pokemons = (await data.json()).results
  return <PokemonList pokemons={pokemons} />
}