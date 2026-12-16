// Read .env variables
function read(name)
{
  const value = process.env[name];

  if( value === undefined || value.trim() === "")
    return null;

  return value.trim();
}

// Return an array of CORS Origins
function originList(name, fallback)
{
  const raw = read(name) ?? fallback;
    
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((origin) =>
    {
      if( origin.endsWith('/'))
      {
        console.warn(`[config] ${name}: removed the slash at the end of "${origin}." Origins never end with a slash.`);
        return origin.replace(/\/+$/, "");
      }

      return origin;
    });   
}

// Supabase Keys
const supabaseUrl = read("SUPABASE_URL");
const supabaseSecretKey = read("SUPABASE_SECRET_KEY");

// Check if both keys have been added to .env
if( supabaseUrl && !supabaseSecretKey)
  throw new Error("SUPABASE_KEY is set, but SUPABASE_SECRET_KEY is missing. Add both, or neither.");

if( supabaseSecretKey && !supabaseUrl)
  throw new Error("SUPABASE_SECRET_KEY is set, but SUPABASE_KEY is missing. Add both, or neither.");

export const config = Object.freeze(
{
  supabaseUrl,
  supabaseSecretKey,

  // If there are no Supabase keys, the API will use built-in sample data.
  useSupabase: Boolean(supabaseUrl && supabaseSecretKey),
  port: Number(read("PORT") ?? 3000),

  // Which websites can read responses from a browser (CORS).
  corsOrigins: originList("CORS_ORIGINS", "http://localhost:5173")
});