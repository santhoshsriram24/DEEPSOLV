'use client';

import { useState, useEffect } from 'react';
import { fetchPokemonTypes } from '@/lib/api';
import { getTypeColor, capitalizeFirst } from '@/lib/utils';

interface TypeFilterProps {
  selectedTypes: string[];
  onTypeToggle: (type: string) => void;
}

export default function TypeFilter({ selectedTypes, onTypeToggle }: TypeFilterProps) {
  const [types, setTypes] = useState<{ name: string; url: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTypes() {
      try {
        const response = await fetchPokemonTypes();
        // Filter out 'unknown' and 'shadow' types as they're not commonly used
        const filteredTypes = response.results.filter(
          (type) => type.name !== 'unknown' && type.name !== 'shadow'
        );
        setTypes(filteredTypes);
      } catch (error) {
        console.error('Error loading types:', error);
      } finally {
        setLoading(false);
      }
    }
    loadTypes();
  }, []);

  if (loading) {
    return (
      <div className="mb-6">
        <div className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
          Filter by Type
        </div>
        <div className="flex flex-wrap gap-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <div className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
        Filter by Type
      </div>
      <div className="flex flex-wrap gap-2">
        {types.map((type) => {
          const isSelected = selectedTypes.includes(type.name);
          return (
            <button
              key={type.name}
              onClick={() => onTypeToggle(type.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isSelected
                  ? `${getTypeColor(type.name)} text-white shadow-md scale-105`
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {capitalizeFirst(type.name)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

