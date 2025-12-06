'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Pokemon } from '@/lib/types';
import { useFavorites } from '@/context/FavoritesContext';
import { getPokemonImageUrl, getTypeColor, capitalizeFirst } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick: () => void;
}

export default function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(pokemon.id);
  };

  const imageUrl = pokemon.sprites.other?.['official-artwork']?.front_default || 
                   pokemon.sprites.front_default || 
                   getPokemonImageUrl(pokemon.id);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow relative"
    >
      <div className="relative h-48 bg-gradient-to-b from-gray-100 to-white dark:from-gray-700 dark:to-gray-800">
        <Image
          src={imageUrl}
          alt={pokemon.name}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">
            {capitalizeFirst(pokemon.name)}
          </h3>
          <button
            onClick={handleFavoriteClick}
            className="focus:outline-none"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <motion.svg
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`w-6 h-6 ${
                favorite ? 'text-yellow-500 fill-current' : 'text-gray-400'
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </motion.svg>
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type.slot}
              className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getTypeColor(
                type.type.name
              )}`}
            >
              {capitalizeFirst(type.type.name)}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

