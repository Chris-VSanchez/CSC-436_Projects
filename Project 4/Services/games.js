// Select whether to use sample data or Supabase data depending on if the keys are set in .env
import { config } from "../Config/env.js";

// Data
import * as fromSample from "./sampleGames.js";
import * as fromSupabase from "./supabaseGames.js";

const source = config.useSupabase ? fromSupabase : fromSample;

export const { listGames, getGame, createGame, patchGame, deleteGame } = source;