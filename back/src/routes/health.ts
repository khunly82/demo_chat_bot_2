import type { FastifyPluginAsync } from "fastify";
import { apiErrorSchema } from "../schemas/chat.js";

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get(
    "/health",
    {
      schema: {
        summary: "Vérifier que le backend répond",
        description: "La route est également soumise au limiteur par IP.",
        tags: ["santé"],
        response: {
          200: {
            type: "object",
            required: ["status"],
            properties: {
              status: { type: "string", const: "ok" },
            },
          },
          429: apiErrorSchema,
          404: apiErrorSchema,
        },
      },
    },
    async () => ({ status: "ok" }),
  );
};
