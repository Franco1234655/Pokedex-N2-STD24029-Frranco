'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

function getId(url: string) {
  return url.split('/').filter(Boolean).pop()
}

export default function PokemonList({ pokemons }: { pokemons: { name: string; url: string }[] }) {
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState<string[]>([])
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('favorites')
    if (saved) setFavorites(JSON.parse(saved))
  }, [])

  function toggleFavorite(name: string) {
    const updated = favorites.includes(name)
      ? favorites.filter((f) => f !== name)
      : [...favorites, name]
    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
  }

  const filtered = pokemons
    .filter((p) => p.name.includes(search.toLowerCase()))
    .filter((p) => !onlyFavorites || favorites.includes(p.name))

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-center text-3xl font-bold">Pokédex</h1>

      <input
        className="mb-3 w-full rounded border border-gray-300 px-3 py-2"
        placeholder="Rechercher un Pokémon"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <label className="mb-4 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={onlyFavorites}
          onChange={(e) => setOnlyFavorites(e.target.checked)}
        />
        Favoris seulement
      </label>

      <ul className="space-y-2">
        {filtered.map((p) => (
          <li
            key={p.name}
            className="flex items-center justify-between rounded border border-gray-300 px-3 py-2 capitalize"
          >
            <div className="flex items-center gap-3">
              <Image
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getId(p.url)}.png`}
                alt={p.name}
                width={56}
                height={56}
              />
              <Link href={`/pokemon/${getId(p.url)}`} className="hover:underline">
                {p.name}
              </Link>
            </div>
            <button
              className="text-xl"
              onClick={() => toggleFavorite(p.name)}
            >
              {favorites.includes(p.name) ? '⭐' : '☆'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}