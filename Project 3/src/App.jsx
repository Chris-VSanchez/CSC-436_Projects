import { useState } from 'react';
import { usePokeLoader } from './Hooks/useFetch';
import { formatName, formatText, normalizeText, regionRanges } from './Components/renderLogic';

import PokemonCard from './Components/PokemonCard';
import PokemonModal from './Components/PokemonModal';

import './App.css'

function App() 
{
  // Three States Pattern
  const { pokemon, loading, error } = usePokeLoader();

  // Search by Query
  const [query, setQuery] = useState("");
  
  // Filter by Region
  const [region, setRegion] = useState("national");
  const [first, last] = regionRanges[region];
  
  // Pokemon in the current region
  const regionPokemon = pokemon.filter(pokemon => pokemon.id >= first && pokemon.id <= last);

  // Resulting List
  const filteredPokemon = pokemon.filter(pokemon =>
    pokemon.id >= first &&
    pokemon.id <= last &&
    normalizeText(formatName(pokemon)).includes(normalizeText(query))
  );

  // Modal State and Pokemon Selection
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // Initial Loading and Error States
  if( loading && pokemon.length === 0)
    return <p>Loading Pokémon...</p>
  
  if( error)
    return <p>Error loading Pokémon: {error}</p>

  return(
    <>
      {/* Searching and Filtering */}
      <div className = "search-container">

        {/* Searchbar */}
        <div className = "search-group">
          <input className = {query.trim() === "" || filteredPokemon.length ? "search-bar" : "search-error"}
          type = "text" value = {query} onChange = {e => setQuery(e.target.value)} placeholder = "Enter Pokémon name"></input>
        
          <button className= "btn-clear" onClick = {() => setQuery("")}>✖</button>
        </div>

        {/* Region Filter */}
        <select className = "selector" value = {region} onChange = {e => setRegion(e.target.value)}>
          
          {Object.entries(regionRanges).map(([region, [start, end]]) =>
            <option key = {region} value = {region}>
              {region === "galar_hisui" ? "Galar / Hisui" : formatText(region)} Pokédex: {start} - {end}
            </option>)}
            
        </select>

      </div>

      {/* Pokemon Display */}
      <div className = "pokedex-grid">
        {filteredPokemon.map(pokemon => 
          <PokemonCard key = {pokemon.id} id = {pokemon.id} 
          pokemon = {pokemon} onClick = {() => setSelectedPokemon(pokemon)}/>)}
      </div>
      
      {/* Loading State */}
      {loading && <p>Loading more Pokémon...</p>}

      {/* Modal */}
      <PokemonModal pokemon = {selectedPokemon} isOpen = {!!selectedPokemon} onClose = {() => setSelectedPokemon(null)}
        allPokemon = {regionPokemon} onSelect = {setSelectedPokemon} />
    </>
  )
}

export default App