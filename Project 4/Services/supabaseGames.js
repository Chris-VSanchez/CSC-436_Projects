// HTTP methods using data from Supabase
import { supabase } from "../Data/supabase.js"

const COLUMNS = "id, name, genre, developer, playtime, tags, created_at";

export async function listGames()
{
  const {data, error} = await supabase
    .from("games")
    .select(COLUMNS)
    .order("id");

  if( error)
    throw error;

  return data;
}

export async function getGame(id)
{
  const {data, error} = await supabase
    .from("games")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if( error)
    throw error;

  return data;
}

export async function createGame(game)
{
  const {data, error} = await supabase
    .from("games")
    .insert(game)
    .select(COLUMNS)
    .single();

  if( error)
    throw error;

  return data;
}

export async function patchGame(id, game)
{
  const {name, genre, developer, playtime, tags} = game;
  const changes = {};

  if( name !== undefined)
    changes.name = name.trim();

  if( genre !== undefined)
    changes.genre = genre.trim();

  if( developer !== undefined)
    changes.developer = developer.trim();

  if( playtime !== undefined)
    changes.playtime = playtime;
  
  if( tags !== undefined)
    changes.tags = tags.map((tag) => tag.trim()).filter(Boolean);

  const {data, error} = await supabase
    .from("games")
    .update(changes)
    .eq("id", id)
    .select(COLUMNS)
    .maybeSingle();

  if( error)
    throw error;

  return data;
}

export async function deleteGame(id)
{
  const {data, error} = await supabase
    .from("games")
    .delete()
    .eq("id", id)
    .select("id");

  if( error)
    throw error;

  return data.length > 0;
}