import type { FastifyPluginAsync } from "fastify";
import {
  apiErrorSchema,
  chatRequestSchema,
  chatResponseSchema,
  type ChatRequest,
  type ChatResponse,
} from "../schemas/chat.js";
import { OpenAIServiceError } from "../services/openai.js";

export type ChatGenerator = (
  request: ChatRequest,
) => Promise<ChatResponse>;

export function createChatRoutes(
  generateResponse: ChatGenerator,
): FastifyPluginAsync {
  return async (app) => {
    app.post<{ Body: ChatRequest }>(
      "/api/chat",
      {
        schema: {
          summary: "Générer une réponse de chat",
          description:
            "Le modèle et les instructions sont définis côté serveur; aucun outil n'est fourni au modèle.",
          tags: ["chat"],
          body: chatRequestSchema,
          response: {
            200: chatResponseSchema,
            400: apiErrorSchema,
            404: apiErrorSchema,
            413: apiErrorSchema,
            429: apiErrorSchema,
            500: apiErrorSchema,
            502: apiErrorSchema,
          },
        },
      },
      async (request, reply) => {
        try {
          return await generateResponse(request.body);
        } catch (error) {
          if (!(error instanceof OpenAIServiceError)) {
            throw error;
          }

          request.log.warn(
            { reason: error.reason, upstreamStatus: error.upstreamStatus },
            "OpenAI request failed",
          );
          return reply.code(502).send({
            error: {
              code: "UPSTREAM_ERROR",
              message: "Le service de génération est temporairement indisponible.",
            },
          });
        }
      },
    );
  };
}
