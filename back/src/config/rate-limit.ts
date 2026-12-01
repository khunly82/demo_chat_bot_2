export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  blockDurationMs: number;
}

export function loadRateLimitConfig(
  env: NodeJS.ProcessEnv = process.env,
): RateLimitConfig {
  const rawBlockDuration = env.RATE_LIMIT_BLOCK_MS ?? "120000";
  if (!/^\d+$/.test(rawBlockDuration)) {
    throw new Error("RATE_LIMIT_BLOCK_MS doit être un nombre entier valide.");
  }

  const blockDurationMs = Number(rawBlockDuration);
  if (
    !Number.isSafeInteger(blockDurationMs) ||
    blockDurationMs < 1_000 ||
    blockDurationMs > 3_600_000
  ) {
    throw new Error("RATE_LIMIT_BLOCK_MS doit être compris entre 1000 et 3600000.");
  }

  return {
    maxRequests: 10,
    windowMs: 1_000,
    blockDurationMs,
  };
}
