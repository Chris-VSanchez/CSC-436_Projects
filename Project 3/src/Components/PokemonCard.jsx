import { formatName, formatText } from "./renderLogic";

function PokemonCard( { pokemon } )
{
  // Formatted Pokemon Data
  const pokemonId = `#${pokemon.id.toString().padStart(4, "0")}`;
  const name = formatName(pokemon);
  const sprite = pokemon.sprites.other["official-artwork"].front_default;
  const types = pokemon.types
    .map(type => <span key = {type.type.name} className = {`type-badge ${type.type.name}`}>{formatText(type.type.name)}</span>)

  return(
    <article className = "pokemon-card"> 

      <img className = "pokemon-img" src = {sprite} alt = {name} loading = "lazy" />
      <div className = "pokemon-id">{pokemonId}</div>
      <p className = "pokemon-name">{name}</p>
      <div className = "pokemon-types">{types}</div>
      
    </article>
  );
}

export default PokemonCard;