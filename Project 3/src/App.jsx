import { useState } from 'react';
import { usePokeLoader } from './Hooks/usePokemon';
import { formatName, formatText, normalizeText, regionRanges } from './Components/renderLogic';

import SkeletonCard from './Components/SkeletonCard';
import PokemonCard from './Components/PokemonCard';
import PokemonModal from './Components/PokemonModal';

import './App.css'

function App() 
{
  // Three States Pattern
  const { pokemon, failed, loading, error } = usePokeLoader();

  // Search by Query
  const [query, setQuery] = useState("");
  
  // Filter by Region
  const [region, setRegion] = useState("national");
  const [first, last] = regionRanges[region];
  
  // Resulting List
  const filteredPokemon = pokemon.filter(pokemon =>
    pokemon.id >= first &&
    pokemon.id <= last &&
    normalizeText(formatName(pokemon)).includes(normalizeText(query))
  );

  // Highest Pokédex number attempted so far, successful or not
  const loadedThrough = Math.max(0, ...pokemon.map(p => p.id), ...failed.map(f => f.id));

  // Modal State and Pokemon Selection
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // Debugging: "off", "loading" or "error"
  const [debugMode, setDebugMode] = useState("off");

  // Show the loading section until loading passes the end of this region (or when debugging)
  const showLoading = debugMode === "loading" || (loading && loadedThrough < last);

  // Real failed loads, or 5 fake ones when debugging
  const shownFailed = debugMode === "error"
    ? Array.from({ length: 5 }, (_, i) => ({ id: i + 1 }))
    : failed;

  if( error)
    return <p>Error loading Pokémon: {error}</p>

  return(
    <>
      {/* Debug Dropdown */}
      <div className = "debugger">
        <select className = "selector" value = {debugMode} onChange = {e => setDebugMode(e.target.value)}>
          <option value = "off">Debug: Off</option>
          <option value = "loading">Debug: Loading State</option>
          <option value = "error">Debug: Error State</option>
        </select>
      </div>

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
      {debugMode === "off" &&
        <div className = "pokedex-grid">
          {filteredPokemon.map(pokemon => 
            <PokemonCard key = {pokemon.id} id = {pokemon.id} 
            pokemon = {pokemon} onClick = {() => setSelectedPokemon(pokemon)}/>)}
        </div>}
      
      {/* Loading State */}
      {showLoading &&
        <div className = "pokedex-grid">
          {Array.from({ length: 50 }, (_, i) =>
            <SkeletonCard key = {i} state = "loading"/>)}
        </div>}

      {/* Error State */}
      {shownFailed.length > 0 &&
        <div className = "pokedex-grid">
          {shownFailed.map(f =>
            <SkeletonCard key = {f.id} state = "error"
            errorMessage = {`Error loading Pokémon #${f.id.toString().padStart(4, "0")}`}/>)}
        </div>}

      {/* Modal */}
      <PokemonModal pokemon = {selectedPokemon} isOpen = {!!selectedPokemon} onClose = {() => setSelectedPokemon(null)}
        allPokemon = {filteredPokemon} onSelect = {setSelectedPokemon} />
    </>
  )
}

export default App