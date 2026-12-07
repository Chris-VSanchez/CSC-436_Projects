import { useEffect, useRef } from "react";
import { formatPokeData } from "./renderLogic";

function PokemonModal( { pokemon, isOpen, onClose } )
{
  const modalRef = useRef(null);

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

  // Formatted Pokemon Data
  if( !pokemon)
    return null;

  const { pokemonId, name, sprite, types } = formatPokeData(pokemon);

  return(
    <dialog ref = {modalRef} onClick = {handleBackdropClick} onClose = {onClose}>
        <img className = "pokemon-img" src = {sprite} alt = {name} loading = "lazy" />
        <div className = "pokemon-id">{pokemonId}</div>
        <p className = "pokemon-name">{name}</p>
        <div className = "pokemon-types">{types}</div>
    </dialog>
  )
}

export default PokemonModal;