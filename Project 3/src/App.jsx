import useFetch from './Hooks/useFetch';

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
      
      <h3>{pokemon.name}</h3>
      <p>{pokemon.id}</p>
      <img src = {pokemon.sprites.other["official-artwork"].front_default} alt = {pokemon.name} />

    </>
  )
}

export default App