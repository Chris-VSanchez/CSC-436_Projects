import { useState, useEffect } from "react";

// Store all Pokémon data
const pokeCache = new Map();

// Fetch, return, and cache the data for an individal Pokemon
function pokeFetch(pokeId)
{
  // Fetch the data for a Pokemon if it is not yet in the cache
  if( !pokeCache.has(pokeId))
  {
    const request = fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}`)
      .then(res => 
      {
        if( !res.ok)
          throw new Error("Pokémon #" + pokeId + " – HTTP: " + res.status);

        return res.json();
      })
      .catch(error =>
      {
        // Delete any loading errors from the cache and retry later
        if( !pokemon)
          pokeCache.delete(pokeId);

        throw error;
      });

      // Add the Pokemon's data to the cache
      pokeCache.set(pokeId, request);
  }

  // Return a Pokemon's data
  return pokeCache.get(pokeId);
}

// Load the data for all Pokémon
export function usePokeLoader(limit = 1025, batchSize = 50)
{
  // Three States Pattern
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>
  {
    let alive = true;

    setPokemon([]);
    setLoading(true);
    setError(null);

    async function loadPokemon()
    {
      const pokemonLoaded = [];
      const failedLoads = [];

      // For every batch
      for( let start = 1; start <= limit; start += batchSize)
      {
        // Create a batch
        const batch = []

        // Fetch the data for every Pokémon in the batch
        for( let pokeId = start; (pokeId < start + batchSize) && (pokeId <= limit); pokeId++)
          batch.push(pokeFetch(pokeId));

        // Wait for every request in the batch, successful or not
        const results = await Promise.allSettled(batch);

        if( !alive)
          return;

        for( const result of results)
        {
          if( result.status === "fulfilled")
            pokemonLoaded.push(result.value);

          else
          {
            console.warn(result.reason.message);
            failedLoads.push(result.reason.message);
          }
        }

        // Show each batch as it arrives
        setPokemon([...pokemonLoaded]);
      }

      // Throw an error if no Pokemon's data was fetched
      if( pokemonLoaded.length === 0)
          throw new Error(failedLoads[0] ?? "No Pokémon could be loaded");
    }

    loadPokemon()
      .catch(error => alive && setError(error.message))
      .finally(() => alive && setLoading(false));

    return () => { alive = false };

  }, [limit, batchSize]);

  return { pokemon, loading, error };
}

export function useFetch(url)
{
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>
  {
    let alive = true;

    setLoading(true);
    setError(null);

    fetch(url)
      .then(res =>
      {
        if( !res.ok)
            throw new Error("HTTP: " + res.status);

        return res.json();
      })
      .then(pokemon => alive && setPokemon(pokemon))
      .catch(error => alive && setError(error.message))
      .finally(() => alive && setLoading(false));
    
      return () => { alive = false };

  }, [url]);

  return { pokemon, loading, error };
}