import Image from 'next/image'
import Link from 'next/link'

export async function generateStaticParams() {
  return Array.from({ length: 151 }, (_, i) => ({ id: String(i + 1) }))
}

async function getPokemon(id: string) {
  'use cache'
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
  return res.json()
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pokemon = await getPokemon(id)

  return (
    <div className="mx-auto max-w-md p-6 text-center capitalize">
      <Link href="/" className="text-sm underline">
        ← Retour
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{pokemon.name}</h1>
      <Image
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={160}
        height={160}
        className="mx-auto"
      />
      <p>Taille : {pokemon.height / 10} m</p>
      <p>Poids : {pokemon.weight / 10} kg</p>
      <p>
        Types :{' '}
        {pokemon.types.map((t: { type: { name: string } }) => t.type.name).join(', ')}
      </p>
    </div>
  )
}