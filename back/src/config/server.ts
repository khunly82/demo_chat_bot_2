export interface ServerConfig {
  host: string;
  port: number;
}

export function loadServerConfig(
  env: NodeJS.ProcessEnv = process.env,
): ServerConfig {
  const host = env.HOST?.trim() || "127.0.0.1";
  const rawPort = env.PORT ?? "3000";

  if (!/^\d+$/.test(rawPort)) {
    throw new Error("PORT doit être un nombre entier entre 1 et 65535.");
  }

  const port = Number(rawPort);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65_535) {
    throw new Error("PORT doit être un nombre entier entre 1 et 65535.");
  }

  return { host, port };
}
