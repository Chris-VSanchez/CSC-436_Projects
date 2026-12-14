import { useEffect, useRef, useState } from "react";
import { useInfoFetch } from "../Hooks/usePokemon";
import { getModalData, formatName, getAdjacentPokemon } from "./renderLogic";

import shinyOff from "../Assets/shinyOff.svg";
import shinyOn from "../Assets/shinyOn.svg";

function PokemonModal( { pokemon, isOpen, onClose, allPokemon, onSelect } )
{
  const modalRef = useRef(null);

  // Extra information and forms
  const { info, forms, loading, error } = useInfoFetch(pokemon?.id);

  // Currently selected form
  const [formId, setFormId] = useState(null);

  // Shiny Toggle
  const [isShiny, setIsShiny] = useState(false);

  // Modal Rendering
  useEffect(() => 
  {
    const dialog = modalRef.current;

    if( !dialog)
      return;
    
    if( isOpen && !dialog.open)
      dialog.showModal();

    if( !isOpen && dialog.open)
      dialog.close();
    
    // Reset the shiny toggle each time the modal opens or closes
    setIsShiny(false);

  }, [isOpen]);

  const handleBackdropClick = (e) =>
  {
    if( e.target === modalRef.current)
      onClose();
  }

  // Formatted Pokemon data
  if( !pokemon)
    return null;

  // Formatted Pokemon information
  const { pokemonId, name, sprite, shiny, types, 
    description, category, height, weight, abilities, stats,
    hasExtraInfo, validForms, currentForm } = getModalData(pokemon, info, forms, formId);

  // Adjacent Pokemon, wrapping around at either end of the list
  const {prevPokemon, nextPokemon} = getAdjacentPokemon(allPokemon, pokemon);

  // Switch the modal to another Pokemon and reset the selected form
  const goTo = (target) =>
  {
    setFormId(null);
    setIsShiny(false);
    onSelect(target);
  }

  return(
    <dialog ref = {modalRef} onClick = {handleBackdropClick} onClose = {onClose} className = "pokemon-modal">
    
      {/* Header */}
      <div className = "modal-header">

        {/* Previous / Next Pokemon */}
        <div className = "header-btns">
          {prevPokemon &&
            <button className = "btn-select" onClick = {() => goTo(prevPokemon)}>
              <span className = "pokemon-id">#{prevPokemon.id.toString().padStart(4, "0")}</span> {formatName(prevPokemon)}
            </button>}

          {nextPokemon &&
            <button className = "btn-select" onClick = {() => goTo(nextPokemon)}>
              {formatName(nextPokemon)} <span className = "pokemon-id">#{nextPokemon.id.toString().padStart(4, "0")}</span>
            </button>}
        </div>

      </div>

      {/* Pokemon Name and Id */}
      <div className = "pokemon-header">

        <p className = "pokemon-name">{name}</p>
        <div className = "pokemon-id">{pokemonId}</div>

      </div>

      {/* Form Dropdown */}
      {validForms.length > 1 &&
        <select className = "selector" value = {currentForm.id} 
          onChange = {e => {setFormId(Number(e.target.value)); setIsShiny(false);}}>
          
          {validForms.map(form =>
            <option key = {form.id} value = {form.id}>
              {formatName(form)}
            </option>)}

        </select>
      }

      <div className = "pokemon-information">

        {/* Left Side */}
        <div>

          <img className = "pokemon-img" src = {isShiny && shiny ? shiny : sprite} alt = {name} loading = "lazy"/>

          <div className = "left-info"> 

            <div>
              <p className = "category" style = { {color: "#000000"} }>Type</p>
              <div className = "pokemon-types">{types}</div>
            </div>

            {shiny &&
            <div className = "shiny-center">
              <p className = "category" style = { {color: "#000000"} }>Shiny</p>

              <button type = "button" className = "shiny-toggler" 
                onClick = {() => setIsShiny(!isShiny)} aria-pressed = {isShiny}>
                <img src = {isShiny ? shinyOn : shinyOff} alt = "Toggle Shiny"/>
              </button>
            </div>}

          </div>

        </div>

        {/* Right Side */}
        <div>

          {hasExtraInfo && <p className = "pokemon-description">{description}</p>}

          <div className = "info-table">

            <p className = "information-category">Height 
              <br /><span className = "category">{height} m</span>
            </p>

            <p className = "information-category">Weight 
              <br /><span className = "category">{weight} kg</span>
            </p>

            {hasExtraInfo && 
              <p className = "information-category">Category 
                <br /><span className = "category">{category}</span>
              </p>}

            <p className = "information-category">Abilities 
              <br /><span className = "category">{abilities}</span>
            </p>

          </div>

          <div className = "pokemon-stats">

            {stats.map(stat =>
              <div className = "stat-row" key = {stat.name}>

                <p>{stat.name}</p>
                <p>{stat.value}</p>

                <div className = "stat-bar">
                  <div className = "stat-bar-fill" style = { { width: `${(stat.value / 255) * 100}%` } }/>
                </div>

              </div>)}

          </div>

        </div>

      </div>

      <button className = "btn-clear" onClick = {onClose}>Return to Pokédex</button>
      
      {/* Extra Information */}
      {loading && <p>Loading extra information...</p>}
      {error && <p>Error loading extra information: {error}</p>}

    </dialog>
  )
}

export default PokemonModal;