import { usePokeLoader } from './Hooks/useFetch';
import PokemonCard from './Components/PokemonCard';

import './App.css'

function App() 
{
  const { pokemon, loading, error } = usePokeLoader();

  if( loading && pokemon.length === 0)
    return <p>Loading Pokemon...</p>
  
  if( error)
    return <p>Error loading pokemon: {error}</p>

  return (
    <>
      <div className = "pokedex-grid">
        {pokemon.map(pokemon => 
          <PokemonCard key = {pokemon.id} id = {pokemon.id} pokemon = {pokemon}></PokemonCard>)}
      </div>

      {loading && <p>Loading more Pokemon...</p>}
    </>
  )
}

export default App