'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Pokemon, PokemonListItem } from '@/lib/types';
import { 
  fetchPokemonList, 
  fetchPokemonByUrl, 
  fetchPokemonByType, 
  fetchAllPokemonNames
} from '@/lib/api';
import SearchBar from './components/SearchBar';
import TypeFilter from './components/TypeFilter';
import PokemonGrid from './components/PokemonGrid';
import Pagination from './components/Pagination';
import PokemonDetailModal from './components/PokemonDetailModal';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import LoginButton from './components/LoginButton';

const POKEMON_PER_PAGE = 20;

export default function Home() {
  const [allPokemonList, setAllPokemonList] = useState<PokemonListItem[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch all Pokémon names for search/filter (only once, cached)
  useEffect(() => {
    async function loadAllPokemonNames() {
      try {
        const response = await fetchAllPokemonNames();
        setAllPokemonList(response.results);
      } catch (err) {
        console.error('Error loading all Pokémon names:', err);
        // Don't set error here, we can still work with paginated API
      }
    }
    loadAllPokemonNames();
  }, []);

  // Main data fetching effect
  useEffect(() => {
    async function loadPokemon() {
      setLoading(true);
      setError(null);
      
      // Determine if we're in filter/search mode
      const hasActiveFilters = searchQuery.trim() !== '' || selectedTypes.length > 0;
      
      try {
        if (hasActiveFilters) {
          // Filter/search mode: fetch based on filters
          let pokemonToFetch: PokemonListItem[] = [];

          if (selectedTypes.length > 0) {
            // Fetch pokemon by type(s)
            const typeResults = await Promise.all(
              selectedTypes.map(type => fetchPokemonByType(type))
            );
            
            // Get unique pokemon from all selected types
            const pokemonMap = new Map<number, PokemonListItem>();
            typeResults.forEach(typeData => {
              typeData.pokemon.forEach(({ pokemon }) => {
                // Extract ID from URL
                const id = parseInt(pokemon.url.split('/').filter(Boolean).pop() || '0');
                if (id > 0) {
                  pokemonMap.set(id, pokemon);
                }
              });
            });
            
            pokemonToFetch = Array.from(pokemonMap.values());
            
            // If multiple types selected, filter to pokemon that have ALL selected types
            if (selectedTypes.length > 1) {
              // We'll filter after fetching details
            }
          } else {
            // Only search query, use all pokemon list
            if (allPokemonList.length === 0) {
              // If list not loaded yet, keep loading state
              setLoading(true);
              return;
            }
            pokemonToFetch = allPokemonList;
          }

          // Apply search filter to the list
          if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            pokemonToFetch = pokemonToFetch.filter((p) =>
              p.name.toLowerCase().includes(query)
            );
          }

          // Fetch details for filtered pokemon
          if (pokemonToFetch.length > 0) {
            const pokemonDetails = await Promise.all(
              pokemonToFetch.map((item) => fetchPokemonByUrl(item.url))
            );

            // If multiple types selected, filter to pokemon that have ALL types
            let finalPokemon = pokemonDetails;
            if (selectedTypes.length > 1) {
              finalPokemon = pokemonDetails.filter((p) =>
                selectedTypes.every(type => 
                  p.types.some(pt => pt.type.name === type)
                )
              );
            }

            setFilteredPokemon(finalPokemon);
            setTotalPages(Math.ceil(finalPokemon.length / POKEMON_PER_PAGE));
          } else {
            setFilteredPokemon([]);
            setTotalPages(1);
          }
        } else {
          // Normal pagination mode
          const offset = (currentPage - 1) * POKEMON_PER_PAGE;
          const response = await fetchPokemonList(offset, POKEMON_PER_PAGE);
          
          // Fetch full details for each Pokémon
          const pokemonDetails = await Promise.all(
            response.results.map((item) => fetchPokemonByUrl(item.url))
          );
          
          setFilteredPokemon(pokemonDetails);
          setTotalPages(Math.ceil(response.count / POKEMON_PER_PAGE));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load Pokémon');
      } finally {
        setLoading(false);
      }
    }
    
    loadPokemon();
  }, [currentPage, searchQuery, selectedTypes, allPokemonList]);

  // Get paginated pokemon for display
  const displayedPokemon = useMemo(() => {
    const hasActiveFilters = searchQuery.trim() !== '' || selectedTypes.length > 0;
    
    if (!hasActiveFilters) {
      return filteredPokemon; // Already paginated by API
    }
    
    // Paginate filtered results
    const startIndex = (currentPage - 1) * POKEMON_PER_PAGE;
    const endIndex = startIndex + POKEMON_PER_PAGE;
    return filteredPokemon.slice(startIndex, endIndex);
  }, [filteredPokemon, currentPage, searchQuery, selectedTypes]);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  const handleTypeToggle = useCallback((type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setCurrentPage(1); // Reset to first page on filter change
  }, []);

  const handlePokemonClick = (pokemon: Pokemon) => {
    setSelectedPokemon(pokemon);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
  };

  const handleRetry = () => {
    setCurrentPage(1);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-end mb-4">
            <LoginButton />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Pokédex Lite
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Explore and discover your favorite Pokémon
          </p>
        </header>

        <div className="mb-6">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="mb-6">
          <TypeFilter
            selectedTypes={selectedTypes}
            onTypeToggle={handleTypeToggle}
          />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : (
          <>
            <PokemonGrid
              pokemon={displayedPokemon}
              onPokemonClick={handlePokemonClick}
            />
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}

        <PokemonDetailModal
          pokemon={selectedPokemon}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </main>
  );
}
