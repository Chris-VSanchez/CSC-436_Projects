// Corrected Pokémon names
const correctedNames =
{
    29: "Nidoran ♀",
    32: "Nidoran ♂",
    83: "Farfetch'd",
    122: "Mr. Mime",
    250: "Ho-Oh",
    386: "Deoxys",
    413: "Wormadam",
    439: "Mime Jr.",
    474: "Porygon-Z",
    487: "Giratina",
    492: "Shaymin",
    550: "Basculin",
    555: "Darmanitan",
    592: "Frillish",
    593: "Jellicent",
    641: "Tornadus",
    642: "Thundurus",
    645: "Landorus",
    647: "Keldeo",
    648: "Meloetta",
    668: "Pyroar",
    669: "Flabébé",
    678: "Meowstic",
    681: "Aegislash",
    710: "Pumpkaboo",
    711: "Gourgeist",
    718: "Zygarde",
    741: "Oricorio",
    745: "Lycanroc",
    746: "Wishiwashi",
    772: "Type: Null",
    774: "Minior",
    778: "Mimikyu",
    782: "Jangmo-o",
    783: "Hakamo-o",
    784: "Kommo-o",
    849: "Toxtricity",
    865: "Sirfetch'd",
    866: "Mr. Rime",
    875: "Eiscue",
    876: "Indeedee",
    877: "Morpeko",
    892: "Urshifu",
    902: "Basculegion",
    905: "Enamorus",
    916: "Oinkologne",
    925: "Maushold",
    931: "Squawkabilly",
    964: "Palafin",
    978: "Tatsugiri",
    982: "Dudunsparce",
    1001: "Wo-Chien",
    1002: "Chien-Pao",
    1003: "Ting-Lu",
    1004: "Chi-Yu"
};

// All Regions and Pokédex Ranges
export const regionRanges = 
{
    national: [1 , 1025],
    kanto: [1 , 151],
    johto: [152 , 251],
    hoenn: [252 , 386],
    sinnoh: [387 , 493],
    unova: [494 , 649],
    kalos: [650 , 721],
    alola: [722 , 809],
    galar_hisui: [810 , 905],
    paldea: [906 , 1025]
}

// Names of all Pokemon Stats
const statNames = 
{
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Attack",
    "special-defense": "Sp. Defense",
    speed: "Speed"
};

// Format Pokémon Names
export function formatName(pokemon)
{
    // If the Pokémon has a corrected name, use that name
    if( pokemon.id && correctedNames[pokemon.id])
        return correctedNames[pokemon.id];

    // Else, format the name normally
    return formatText(pokemon.name);
}

// Format Hyphenated Text
export function formatText(text) 
{
    // Split every word by hyphen, capitalize every word, and join them by spaces
    return text
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Format Text for Searching
export function normalizeText(text)
{
    return text
        .toLowerCase()
        .replace(/♀/g, "f")
        .replace(/♂/g, "m")
        .replace(/[\s\.\-\'']/g, "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

export function formatPokeData(pokemon)
{
    // Formatted Pokemon Data
    const pokemonId = `#${pokemon.id.toString().padStart(4, "0")}`;
    const name = formatName(pokemon);
    const sprite = pokemon.sprites.other["official-artwork"].front_default;
    const shiny = pokemon.sprites.other["official-artwork"].front_shiny;
    const types = pokemon.types
      .map(type => <span key = {type.type.name} className = {`type-badge ${type.type.name}`}>{formatText(type.type.name)}</span>)
    
    return { pokemonId, name, sprite, shiny, types };
}

// Format the Pokemon's data for the Modal to display
export function formatModalData(info, pokemon, currentForm)
{
    // Pokémon Description
    const description = info?.flavor_text_entries
        .filter(l => l.language.name === "en")
        .pop()
        ?.flavor_text.replace(/[\n\f]/g, " ");

    // Pokémon Category
    const category = info?.genera
        .find(l => l.language.name === "en")
        ?.genus.replace(" Pokémon", "");

    // Pokémon Height
    const height = (currentForm.height / 10).toFixed(1);

    // Pokémon Weight
    const weight = (currentForm.weight / 10).toFixed(1);

    // Pokémon Abilities
    const abilities = currentForm.abilities
        .map(a => formatText(a.ability.name))
        .join(", ");

    // Pokémon Stats
    const stats = currentForm.stats.map(stat => 
    ({
        name: statNames[stat.stat.name],
        value: stat.base_stat
    }));

    // Formatted Pokémon Data
    const { pokemonId, name } = formatPokeData(pokemon);
    const { sprite, shiny, types } = formatPokeData(currentForm);

    return { pokemonId, name, sprite, shiny, types, description, category, height, weight, abilities, stats};
}

// Forms that can be picked in the modal's dropdown
export function getValidForms(pokemon, forms)
{
    // Filter out forms without official artwork
    const validForms = forms.filter(form => form.sprites.other["official-artwork"].front_default !== null);

    // Special case for Pikachu: only keep the base form and Gigantamax
    if( pokemon.id === 25)
        return validForms.filter(form => form.name === "pikachu" || form.name === "pikachu-gmax");

    return validForms;
}

export function getModalData(pokemon, info, forms, formId)
{
    // Ignore info left over from the previously opened Pokémon
    const extraInfo = info?.id === pokemon.id ? info : null;

    // Valid forms for the dropdown
    const validForms = getValidForms(pokemon, forms);

    // Selected Form
    const currentForm = validForms.find(form => form.id === formId) ?? pokemon;

    return { hasExtraInfo: extraInfo !== null, validForms, currentForm, ...formatModalData(extraInfo, pokemon, currentForm)};
}

// Adjacent Pokémon, wrapping around at either end of the list
export function getAdjacentPokemon(allPokemon, pokemon)
{
    const index = allPokemon.findIndex(p => p.id === pokemon.id);

    if( index === -1)
        return { prevPokemon: undefined, nextPokemon: undefined };

    const count = allPokemon.length;

    return {prevPokemon: allPokemon[(index - 1 + count) % count], nextPokemon: allPokemon[(index + 1) % count]};
}