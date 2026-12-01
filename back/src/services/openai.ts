import type { OpenAIConfig } from "../config/openai.js";
import type { ChatRequest, ChatResponse } from "../schemas/chat.js";

const RESPONSES_URL = "https://api.openai.com/v1/responses";
const SYSTEM_INSTRUCTIONS =
  "Tu es un assistant de chatbot utile et clair. Réponds dans la langue de l'utilisateur. " +
  "N'affirme pas avoir effectué d'action dans un système externe.";

export type OpenAIErrorReason =
  | "network_error"
  | "timeout"
  | "upstream_error"
  | "incomplete_response"
  | "invalid_response";

export class OpenAIServiceError extends Error {
  constructor(
    readonly reason: OpenAIErrorReason,
    readonly upstreamStatus?: number,
  ) {
    super("La génération OpenAI a échoué.");
    this.name = "OpenAIServiceError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractAssistantText(response: unknown): string | undefined {
  if (!isRecord(response) || !Array.isArray(response.output)) {
    return undefined;
  }

  const textParts: string[] = [];
  for (const item of response.output) {
    if (
      !isRecord(item) ||
      item.type !== "message" ||
      item.role !== "assistant" ||
      !Array.isArray(item.content)
    ) {
      continue;
    }

    for (const part of item.content) {
      if (!isRecord(part)) {
        continue;
      }

      if (part.type === "output_text" && typeof part.text === "string") {
        textParts.push(part.text);
      } else if (part.type === "refusal" && typeof part.refusal === "string") {
        textParts.push(part.refusal);
      }
    }
  }

  const text = textParts.join("");
  return text.trim() ? text : undefined;
}

export async function generateChatResponse(
  request: ChatRequest,
  config: OpenAIConfig,
  fetchImplementation: typeof fetch = fetch,
): Promise<ChatResponse> {
  let response: Response;
  try {
    response = await fetchImplementation(RESPONSES_URL, {
      method: "POST",
      headers: {
        authorization: `Bearer ${config.apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: config.model,
        instructions: SYSTEM_INSTRUCTIONS,
        input: request.messages,
        max_output_tokens: config.maxOutputTokens,
        reasoning: { effort: "low" },
        store: false,
      }),
      signal: AbortSignal.timeout(config.timeoutMs),
    });
  } catch (error) {
    const reason =
      error instanceof Error && error.name === "TimeoutError"
        ? "timeout"
        : "network_error";
    throw new OpenAIServiceError(reason);
  }

  if (!response.ok) {
    throw new OpenAIServiceError("upstream_error", response.status);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new OpenAIServiceError("invalid_response");
  }

  if (isRecord(payload) && payload.status === "incomplete") {
    throw new OpenAIServiceError("incomplete_response");
  }

  const content = extractAssistantText(payload);
  if (!content) {
    throw new OpenAIServiceError("invalid_response");
  }

  return {
    message: {
      role: "assistant",
      content,
    },
  };
}
