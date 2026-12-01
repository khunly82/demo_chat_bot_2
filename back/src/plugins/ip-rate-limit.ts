import { performance } from "node:perf_hooks";
import type { FastifyInstance } from "fastify";
import type { RateLimitConfig } from "../config/rate-limit.js";

interface IpRateLimitEntry {
  timestamps: number[];
  blockedUntil: number;
}

export type IpRateLimitDecision =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

export class IpRateLimiter {
  private readonly requestsByIp = new Map<string, IpRateLimitEntry>();

  constructor(
    private readonly config: RateLimitConfig,
    private readonly now: () => number = () => performance.now(),
  ) {}

  consume(ip: string): IpRateLimitDecision {
    const now = this.now();
    const entry = this.requestsByIp.get(ip) ?? {
      timestamps: [],
      blockedUntil: 0,
    };

    if (entry.blockedUntil > now) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil((entry.blockedUntil - now) / 1_000),
      };
    }

    if (entry.blockedUntil > 0) {
      entry.timestamps = [];
      entry.blockedUntil = 0;
    }

    while (entry.timestamps.length > 0) {
      const oldestTimestamp = entry.timestamps[0];
      if (
        oldestTimestamp === undefined ||
        oldestTimestamp > now - this.config.windowMs
      ) {
        break;
      }

      entry.timestamps.shift();
    }

    if (entry.timestamps.length >= this.config.maxRequests) {
      entry.timestamps = [];
      entry.blockedUntil = now + this.config.blockDurationMs;
      this.requestsByIp.set(ip, entry);
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(this.config.blockDurationMs / 1_000),
      };
    }

    entry.timestamps.push(now);
    this.requestsByIp.set(ip, entry);
    return { allowed: true };
  }

  removeExpiredEntries(): void {
    const now = this.now();
    const oldestAllowedTimestamp = now - this.config.windowMs;

    for (const [ip, entry] of this.requestsByIp) {
      if (entry.blockedUntil > now) {
        continue;
      }

      while (entry.timestamps.length > 0) {
        const oldestTimestamp = entry.timestamps[0];
        if (
          oldestTimestamp === undefined ||
          oldestTimestamp > oldestAllowedTimestamp
        ) {
          break;
        }

        entry.timestamps.shift();
      }

      if (entry.timestamps.length === 0) {
        this.requestsByIp.delete(ip);
      }
    }
  }
}

export function registerIpRateLimit(
  app: FastifyInstance,
  limiter: IpRateLimiter,
  config: RateLimitConfig,
): void {
  const cleanupIntervalMs = Math.max(
    config.windowMs,
    Math.min(config.blockDurationMs, 60_000),
  );
  const cleanupInterval = setInterval(
    () => limiter.removeExpiredEntries(),
    cleanupIntervalMs,
  );
  cleanupInterval.unref();

  app.addHook("onClose", async () => {
    clearInterval(cleanupInterval);
  });

  app.addHook("onRequest", async (request, reply) => {
    const decision = limiter.consume(request.ip);
    if (decision.allowed) {
      return;
    }

    reply.header("Retry-After", String(decision.retryAfterSeconds));
    return reply.code(429).send({
      error: {
        code: "RATE_LIMITED",
        message: "Trop de requêtes. Réessayez après le délai indiqué.",
      },
    });
  });
}
