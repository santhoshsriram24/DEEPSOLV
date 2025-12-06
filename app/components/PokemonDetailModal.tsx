'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Pokemon } from '@/lib/types';
import { useFavorites } from '@/context/FavoritesContext';
import { getPokemonImageUrl, getTypeColor, capitalizeFirst } from '@/lib/utils';

interface PokemonDetailModalProps {
  pokemon: Pokemon | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PokemonDetailModal({
  pokemon,
  isOpen,
  onClose,
}: PokemonDetailModalProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!pokemon) return null;

  const favorite = isFavorite(pokemon.id);
  const imageUrl =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default ||
    getPokemonImageUrl(pokemon.id);

  const handleFavoriteClick = () => {
    toggleFavorite(pokemon.id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Close"
                >
                  <svg
                    className="w-6 h-6 text-gray-600 dark:text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <div className="bg-gradient-to-b from-gray-100 to-white dark:from-gray-700 dark:to-gray-800 p-8">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="relative w-64 h-64 flex-shrink-0">
                      <Image
                        src={imageUrl}
                        alt={pokemon.name}
                        fill
                        className="object-contain"
                        sizes="256px"
                      />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                          {capitalizeFirst(pokemon.name)}
                        </h2>
                        <button
                          onClick={handleFavoriteClick}
                          className="focus:outline-none"
                          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <motion.svg
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className={`w-8 h-8 ${
                              favorite ? 'text-yellow-500 fill-current' : 'text-gray-400'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </motion.svg>
                        </button>
                      </div>
                      <div className="text-gray-600 dark:text-gray-400 mb-4">
                        #{String(pokemon.id).padStart(3, '0')}
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                        {pokemon.types.map((type) => (
                          <span
                            key={type.slot}
                            className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getTypeColor(
                              type.type.name
                            )}`}
                          >
                            {capitalizeFirst(type.type.name)}
                          </span>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Height:</span>
                          <span className="ml-2 font-semibold text-gray-800 dark:text-white">
                            {(pokemon.height / 10).toFixed(1)} m
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                          <span className="ml-2 font-semibold text-gray-800 dark:text-white">
                            {(pokemon.weight / 10).toFixed(1)} kg
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    Base Stats
                  </h3>
                  <div className="space-y-3">
                    {pokemon.stats.map((stat) => (
                      <div key={stat.stat.name}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                            {stat.stat.name.replace('-', ' ')}
                          </span>
                          <span className="text-sm font-semibold text-gray-800 dark:text-white">
                            {stat.base_stat}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(stat.base_stat / 255) * 100}%` }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-blue-500 h-2 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 mt-6">
                    Abilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability.ability.name}
                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 capitalize"
                      >
                        {ability.ability.name.replace('-', ' ')}
                        {ability.is_hidden && (
                          <span className="ml-1 text-xs text-gray-500">(hidden)</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

