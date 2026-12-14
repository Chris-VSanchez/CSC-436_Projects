import { formatPokeData } from "./renderLogic";

function PokemonCard( { pokemon, onClick } )
{
  // Formatted Pokemon Data
  const { pokemonId, name, sprite, types } = formatPokeData(pokemon);
 
  return(
    <button onClick = {onClick} className = "pokemon-card"> 

      <img className = "pokemon-img" src = {sprite} alt = {name} loading = "lazy" />
      <div className = "pokemon-id">{pokemonId}</div>
      <p className = "pokemon-name">{name}</p>
      <div className = "pokemon-types">{types}</div>
      
    </button>
  );
}

export default PokemonCard;