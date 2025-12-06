// Custom hooks for Pokemon-related functionality
// Note: These hooks are optional and can be used for more complex state management
// Currently, the main page handles state directly, but these can be extracted if needed

import { useState, useEffect } from 'react';
import { Pokemon } from '@/lib/types';
import { fetchPokemonList, fetchPokemonByUrl } from '@/lib/api';

export function usePokemonList(page: number, limit: number = 20) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function loadPokemon() {
      setLoading(true);
      setError(null);
      try {
        const offset = (page - 1) * limit;
        const response = await fetchPokemonList(offset, limit);
        
        const pokemonDetails = await Promise.all(
          response.results.map((item) => fetchPokemonByUrl(item.url))
        );
        
        setPokemon(pokemonDetails);
        setTotalPages(Math.ceil(response.count / limit));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load Pokémon');
      } finally {
        setLoading(false);
      }
    }
    loadPokemon();
  }, [page, limit]);

  return { pokemon, loading, error, totalPages };
}

