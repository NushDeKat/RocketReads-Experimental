/**
 * OpenAI client — lazy singleton.
 * Call getOpenAI() wherever you need to make API calls.
 * The client is only instantiated on the first real call, so the module can be
 * imported safely in demo mode without throwing when no key is present.
 *
 * Usage:
 *   import { getOpenAI } from "@/lib/openai";
 *   const text = await getOpenAI().chat.completions.create({ model: "gpt-4o", ... });
 *   const img  = await getOpenAI().images.generate({ model: "gpt-image-1", ... });
 */

import OpenAI from "openai";

const PLACEHOLDER_KEY = "your-openai-api-key-here";

let _client: OpenAI | null = null;

/**
 * Returns the shared OpenAI client, creating it on first use.
 * Throws a clear error if the API key is missing or still set to the placeholder.
 */
export function getOpenAI(): OpenAI {
  if (!_client) {
    const key = process.env.OPENAI_API_KEY;
    if (!key || key === PLACEHOLDER_KEY) {
      throw new Error(
        "OPENAI_API_KEY is missing or placeholder — add a real key to .env.local"
      );
    }
    _client = new OpenAI({ apiKey: key });
  }
  return _client;
}
