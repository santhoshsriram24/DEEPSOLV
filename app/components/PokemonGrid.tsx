'use client';

import { Pokemon } from '@/lib/types';
import PokemonCard from './PokemonCard';

interface PokemonGridProps {
  pokemon: Pokemon[];
  onPokemonClick: (pokemon: Pokemon) => void;
}

export default function PokemonGrid({ pokemon, onPokemonClick }: PokemonGridProps) {
  if (pokemon.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 text-lg">
          No Pokémon found. Try adjusting your search or filters.
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          onClick={() => onPokemonClick(p)}
        />
      ))}
    </div>
  );
}

