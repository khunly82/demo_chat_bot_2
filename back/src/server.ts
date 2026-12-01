import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { buildApp } from "./app.js";
import { loadOpenAIConfig } from "./config/openai.js";
import { loadTrustedProxyAddresses } from "./config/proxies.js";
import { loadRateLimitConfig } from "./config/rate-limit.js";
import { loadServerConfig } from "./config/server.js";

async function startServer(): Promise<void> {
  const envFilePath = fileURLToPath(new URL("../.env", import.meta.url));
  if (existsSync(envFilePath)) {
    process.loadEnvFile(envFilePath);
  }

  const config = loadServerConfig();
  const openAIConfig = loadOpenAIConfig();
  const rateLimitConfig = loadRateLimitConfig();
  const trustedProxyAddresses = loadTrustedProxyAddresses();
  const app = buildApp({
    openAIConfig,
    rateLimitConfig,
    trustedProxyAddresses,
  });

  await app.listen(config);
}

startServer().catch((error: unknown) => {
  console.error("Impossible de démarrer le backend.", error);
  process.exitCode = 1;
});
