import { useState, useEffect } from "react";

// Store all Pokemon data
const pokeCache = new Map();

// Store all Pokemon species data
const infoCache = new Map();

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
          throw new Error("Pokémon #" + pokeId + " - HTTP: " + res.status);

        return res.json();
      })
      .catch(error =>
      {
        // Delete any loading errors from the cache and retry later
        pokeCache.delete(pokeId);
        throw error;
      });

      // Add the Pokemon's data to the cache
      pokeCache.set(pokeId, request);
  }

  // Return a Pokemon's data
  return pokeCache.get(pokeId);
}

// Fetch, return, and cache the species data for an individual Pokemon
function infoFetch(pokeId)
{
  if( !infoCache.has(pokeId))
  {
    const request = fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokeId}`)
      .then(res =>
      {
        if( !res.ok)
          throw new Error("Pokémon Species #" + pokeId + " - HTTP: " + res.status);

        return res.json();
      })
      .catch(error =>
      {
        // Delete any loading errors from the cache and retry later
        infoCache.delete(pokeId);
        throw error;
      });

    // Add the Pokemon's species data to the cache
    infoCache.set(pokeId, request);
  }

  // Return a Pokemon's species data
  return infoCache.get(pokeId);
}

// Load the data for all Pokémon
export function usePokeLoader(limit = 1025, batchSize = 50)
{
  // Three States Pattern
  const [pokemon, setPokemon] = useState([]);
  const [failed, setFailed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>
  {
    let alive = true;

    setPokemon([]);
    setFailed([]);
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

        results.forEach((result, index) =>
        {
          if( result.status === "fulfilled")
            pokemonLoaded.push(result.value);

          else
          {
            console.warn(result.reason.message);
            failedLoads.push({ id: start + index, message: result.reason.message });
          }
        });

        // Show each batch as it arrives
        setPokemon([...pokemonLoaded]);
        setFailed([...failedLoads]);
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

  return { pokemon, failed, loading, error };
}

// Fetch or retrieve the extra information and forms for a Pokémon
export function useInfoFetch(pokeId)
{
  // Three States Pattern
  const [info, setInfo] = useState(null);
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>
  {
    let alive = true;

    setInfo(null);
    setForms([]);
    setError(null);

    // Do nothing while the modal is closed
    if( !pokeId)
    {
      setLoading(false);
      return;
    }

    setLoading(true);

    async function loadInfo()
    {
      // Get or fetch the extra information
      const extraData = await infoFetch(pokeId);

      // Get the form IDs
      const formIds = extraData.varieties
        .map(v => v.pokemon.url.match(/(\d+)\/?$/))
        .filter(match => match)
        .map(match => Number(match[1]));

      // Get or fetch the data for every form, successful or not
      const results = await Promise.allSettled(formIds.map(formId => pokeFetch(formId)));

      if( !alive)
        return;

      const formsLoaded = [];

      for( const result of results)
      {
        if( result.status === "fulfilled")
          formsLoaded.push(result.value);

        else
          console.warn(result.reason.message);
      }

      setInfo(extraData);
      setForms(formsLoaded);
    }

    loadInfo()
      .catch(error => alive && setError(error.message))
      .finally(() => alive && setLoading(false));

    return () => { alive = false };

  }, [pokeId]);

  return { info, forms, loading, error };
}