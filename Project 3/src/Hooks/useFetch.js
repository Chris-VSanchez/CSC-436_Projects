import { useState, useEffect } from "react";

function useFetch(url)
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

export default useFetch;