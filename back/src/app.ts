import Fastify, { type FastifyInstance } from "fastify";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import type { OpenAIConfig } from "./config/openai.js";
import type { RateLimitConfig } from "./config/rate-limit.js";
import { createChatRoutes } from "./routes/chat.js";
import { healthRoutes } from "./routes/health.js";
import { IpRateLimiter, registerIpRateLimit } from "./plugins/ip-rate-limit.js";
import { generateChatResponse } from "./services/openai.js";

function getErrorStatusCode(error: unknown): number | undefined {
  if (
    typeof error !== "object" ||
    error === null ||
    !("statusCode" in error) ||
    typeof error.statusCode !== "number"
  ) {
    return undefined;
  }

  return error.statusCode;
}

export interface AppOptions {
  openAIConfig: OpenAIConfig;
  rateLimitConfig: RateLimitConfig;
  trustedProxyAddresses: string[];
  logger?: boolean;
  fetchImplementation?: typeof fetch;
}

export function buildApp(options: AppOptions): FastifyInstance {
  const fetchImplementation = options.fetchImplementation ?? fetch;
  const rateLimiter = new IpRateLimiter(options.rateLimitConfig);
  const app = Fastify({
    logger: options.logger ?? true,
    bodyLimit: 256 * 1024,
    trustProxy:
      options.trustedProxyAddresses.length > 0
        ? options.trustedProxyAddresses
        : false,
    ajv: {
      customOptions: {
        removeAdditional: false,
      },
    },
  });

  registerIpRateLimit(app, rateLimiter, options.rateLimitConfig);

  if (process.env.NODE_ENV === "development") {
    app.register(swagger, {
      openapi: {
        openapi: "3.1.0",
        info: {
          title: "Demo Chat Bot Backend API",
          version: "1.0.0",
          description: "API serveur de chat destinée au frontend React.",
        },
        servers: [{ url: "/" }],
      },
    });
    app.register(swaggerUi, {
      routePrefix: "/documentation",
      uiConfig: {
        deepLinking: false,
        docExpansion: "list",
      },
      staticCSP: true,
    });
  }

  app.register(healthRoutes);
  app.register(
    createChatRoutes((request) =>
      generateChatResponse(request, options.openAIConfig, fetchImplementation),
    ),
  );

  app.setErrorHandler((error, request, reply) => {
    const statusCode = getErrorStatusCode(error);

    if (statusCode === 400) {
      return reply.code(400).send({
        error: {
          code: "INVALID_REQUEST",
          message: "La requête est invalide.",
        },
      });
    }

    if (statusCode === 413) {
      return reply.code(413).send({
        error: {
          code: "PAYLOAD_TOO_LARGE",
          message: "Le corps de la requête dépasse la taille maximale autorisée.",
        },
      });
    }

    const errorName = error instanceof Error ? error.name : "UnknownError";
    request.log.error({ errorName }, "Request failed");
    return reply.code(500).send({
      error: {
        code: "INTERNAL_ERROR",
        message: "Une erreur interne est survenue.",
      },
    });
  });

  app.setNotFoundHandler(async (_request, reply) =>
    reply.code(404).send({
      error: {
        code: "NOT_FOUND",
        message: "La route demandée est introuvable.",
      },
    }),
  );

  return app;
}
