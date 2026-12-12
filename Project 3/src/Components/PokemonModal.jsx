import { useEffect, useRef, useState } from "react";
import { useInfoFetch } from "../Hooks/useFetch";
import { getModalData, formatName } from "./renderLogic";

function PokemonModal( { pokemon, isOpen, onClose } )
{
  const modalRef = useRef(null);

  // Extra information and forms
  const { info, forms, loading, error } = useInfoFetch(pokemon?.id);

  // Currently selected form
  const [formId, setFormId] = useState(null);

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

  }, [isOpen]);

  const handleBackdropClick = (e) =>
  {
    if( e.target === modalRef.current)
      onClose();
  }

  // Formatted Pokemon data
  if( !pokemon)
    return null;

  // Ignore info left over from the previously opened Pokemon
  const extraInfo = info?.id === pokemon.id ? info : null;

  // Formatted Pokemon information
  const { pokemonId, name, sprite, types, 
    description, category, height, weight, abilities, stats,
    hasExtraInfo, validForms, currentForm } = getModalData(pokemon, info, forms, formId);

  return(
    <dialog ref = {modalRef} onClick = {handleBackdropClick} onClose = {onClose} className = "pokemon-modal">
    
      {/* Pokemon Name and Id */}
      <div className = "pokemon-header">
        <p className = "pokemon-name">{name}</p>
        <div className = "pokemon-id">{pokemonId}</div>
      </div>

      {/* Form Dropdown */}
      {validForms.length > 1 &&
        <select className = "selector" value = {currentForm.id} onChange = {e => setFormId(Number(e.target.value))}>
          
          {validForms.map(form =>
            <option key = {form.id} value = {form.id}>
              {formatName(form)}
            </option>)}

        </select>
      }

      <div className = "pokemon-information">

        {/* Left Side */}
        <div>

          <img className = "pokemon-img" src = {sprite} alt = {name} loading = "lazy"/>

          <p className = "category" style = { {color: "#000000"} }>Type</p>
          <div className = "pokemon-types">{types}</div>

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
      
      {/* Extra Information */}
      {loading && <p>Loading extra information...</p>}
      {error && <p>Error loading extra information: {error}</p>}

    </dialog>
  )
}

export default PokemonModal;