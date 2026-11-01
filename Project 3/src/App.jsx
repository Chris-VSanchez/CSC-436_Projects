import useFetch from './Hooks/useFetch';

import PokemonCard from './Components/PokemonCard';

import './App.css'

function App() 
{
  const URL = `https://pokeapi.co/api/v2/pokemon/lucario`;

  const { pokemon, loading, error } = useFetch(URL);

  if( loading)
    return <p>Loading Pokemon...</p>
  
  if( error)
    return <p>Error loading pokemon: {error}</p>

  return (
    <>
      <div className = "pokedex-grid">
        <PokemonCard key = {pokemon.id} id = {pokemon.id} pokemon = {pokemon}></PokemonCard>
      </div>
    </>
  )
}

export default App