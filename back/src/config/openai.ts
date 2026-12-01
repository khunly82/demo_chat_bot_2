export interface OpenAIConfig {
  apiKey: string;
  model: string;
  maxOutputTokens: number;
  timeoutMs: number;
}

const DEFAULT_MODEL = "gpt-6.1-terra";

function readBoundedInteger(
  env: NodeJS.ProcessEnv,
  name: string,
  defaultValue: number,
  minimum: number,
  maximum: number,
): number {
  const rawValue = env[name] ?? String(defaultValue);

  if (!/^\d+$/.test(rawValue)) {
    throw new Error(`${name} doit être un nombre entier valide.`);
  }

  const value = Number(rawValue);
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
    throw new Error(`${name} doit être compris entre ${minimum} et ${maximum}.`);
  }

  return value;
}

export function loadOpenAIConfig(
  env: NodeJS.ProcessEnv = process.env,
): OpenAIConfig {
  const apiKey = env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY est obligatoire pour démarrer le backend.");
  }

  const model = env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(model)) {
    throw new Error("OPENAI_MODEL contient un identifiant invalide.");
  }

  return {
    apiKey,
    model,
    maxOutputTokens: readBoundedInteger(
      env,
      "OPENAI_MAX_OUTPUT_TOKENS",
      1_024,
      1,
      4_096,
    ),
    timeoutMs: readBoundedInteger(
      env,
      "OPENAI_TIMEOUT_MS",
      30_000,
      1_000,
      60_000,
    ),
  };
}
