// PokéAPI client functions

import { Pokemon, PokemonListResponse, TypeListResponse, TypeDetailResponse } from './types';

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';

// Fetch paginated list of Pokémon
export async function fetchPokemonList(offset: number = 0, limit: number = 20): Promise<PokemonListResponse> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon list: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokémon list:', error);
    throw error;
  }
}

// Fetch single Pokémon by ID
export async function fetchPokemonById(id: number): Promise<Pokemon> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching Pokémon ${id}:`, error);
    throw error;
  }
}

// Fetch single Pokémon by name
export async function fetchPokemonByName(name: string): Promise<Pokemon> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon/${name.toLowerCase()}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching Pokémon ${name}:`, error);
    throw error;
  }
}

// Fetch all Pokémon types for filtering
export async function fetchPokemonTypes(): Promise<TypeListResponse> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/type`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch types: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching types:', error);
    throw error;
  }
}

// Fetch multiple Pokémon by their URLs (for list view)
export async function fetchPokemonByUrl(url: string): Promise<Pokemon> {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching Pokémon by URL:', error);
    throw error;
  }
}

// Fetch Pokémon by type
export async function fetchPokemonByType(typeName: string): Promise<TypeDetailResponse> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/type/${typeName.toLowerCase()}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch type: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching type ${typeName}:`, error);
    throw error;
  }
}

// Fetch all Pokémon names (for search)
export async function fetchAllPokemonNames(): Promise<PokemonListResponse> {
  try {
    // Fetch a large limit to get all pokemon names
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon?offset=0&limit=2000`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon list: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching all Pokémon names:', error);
    throw error;
  }
}

