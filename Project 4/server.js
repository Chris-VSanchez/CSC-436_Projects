// Local API using npm run dev command

// From /Config
import { config } from "./Config/env.js"

// From App.js
import app from "./app.js"

// For /api/health to recognize local device from Vercel
app.locals.startedBy = "server.js";

app.listen(config.port, (error) =>
{
  if( error)
  {
    console.error(`Could not start on port ${config.port}: ${error.code ?? error.message}.`);
    console.error("Is another server already running? Find that terminal and press Ctrl + C.");
    process.exit(1);
  }

  console.log(`View Games Library at http://localhost:${config.port}`);
  console.log(`Database: ${config.useSupabase ? "Supabase" : "Sample Data (No Supabase keys found)"}`);
  console.log(`CORS allows: ${config.corsOrigins.join(", ")}`);
});