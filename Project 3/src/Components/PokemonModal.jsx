import { useEffect, useRef, useState } from "react";
import { useInfoFetch } from "../Hooks/useFetch";
import { formatModalData, formatName } from "./renderLogic";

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

  // Ignore info left over from the previously opened Pokémon for the one render before the hook resets
  const extraInfo = info?.id === pokemon.id ? info : null;

  // Get the forms and filter out forms without artwork
  let validForms = forms.filter(form => form.sprites.other["official-artwork"].front_default !== null);

  // Special case for Pikachu
  if( pokemon.id === 25)
    validForms = validForms.filter(form => form.name === "pikachu" || form.name === "pikachu-gmax");

  // Selected form (falls back to the base Pokémon, e.g. when a new Pokémon is opened)
  const currentForm = validForms.find(form => form.id === formId) ?? pokemon;

   // Formatted Pokémon information
  const { pokemonId, name, sprite, types, 
    description, category, height, weight, abilities} = formatModalData(extraInfo, pokemon, currentForm);

  return(
    <dialog ref = {modalRef} onClick = {handleBackdropClick} onClose = {onClose} className = "pokemon-modal">
      
      <img className = "pokemon-img" src = {sprite} alt = {name} loading = "lazy"/>

      <div className = "pokemon-id">{pokemonId}</div>
      <p className = "pokemon-name">{name}</p>

      {/* Form Dropdown */}
      {validForms.length > 1 &&
        <select value = {currentForm.id} onChange = {e => setFormId(Number(e.target.value))}>
          
          {validForms.map(form =>
            <option key = {form.id} value = {form.id}>
              {formatName(form)}
            </option>)}

        </select>
      }

      <div className = "pokemon-types">{types}</div>

      {/* Extra Information */}
      {loading && <p>Loading extra information...</p>}
      {error && <p>Error loading extra information: {error}</p>}

      {extraInfo &&
        <>
          <p>Description: {description}</p>
          <p>Category: {category}</p>
        </>
      }

      <p>Height: {height} m</p>
      <p>Weight: {weight} kg</p>
      <p>Abilities: {abilities}</p>

    </dialog>
  )
}

export default PokemonModal;