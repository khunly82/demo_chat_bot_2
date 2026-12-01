export const chatRequestSchema = {
  type: "object",
  additionalProperties: false,
  required: ["messages"],
  properties: {
    messages: {
      type: "array",
      minItems: 1,
      maxItems: 20,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["role", "content"],
        properties: {
          role: {
            type: "string",
            enum: ["user", "assistant"],
          },
          content: {
            type: "string",
            minLength: 1,
            maxLength: 4_000,
            pattern: "\\S",
          },
        },
      },
    },
  },
} as const;

export const chatResponseSchema = {
  type: "object",
  additionalProperties: false,
  required: ["message"],
  properties: {
    message: {
      type: "object",
      additionalProperties: false,
      required: ["role", "content"],
      properties: {
        role: { type: "string", const: "assistant" },
        content: { type: "string", minLength: 1 },
      },
    },
  },
} as const;

export const apiErrorSchema = {
  type: "object",
  additionalProperties: false,
  required: ["error"],
  properties: {
    error: {
      type: "object",
      additionalProperties: false,
      required: ["code", "message"],
      properties: {
        code: {
          type: "string",
          enum: [
            "INVALID_REQUEST",
            "PAYLOAD_TOO_LARGE",
            "RATE_LIMITED",
            "INTERNAL_ERROR",
            "NOT_FOUND",
            "UPSTREAM_ERROR",
          ],
        },
        message: { type: "string" },
      },
    },
  },
} as const;

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
}

export interface ChatResponse {
  message: {
    role: "assistant";
    content: string;
  };
}

export interface ApiError {
  error: {
    code:
      | "INVALID_REQUEST"
      | "PAYLOAD_TOO_LARGE"
      | "RATE_LIMITED"
      | "INTERNAL_ERROR"
      | "NOT_FOUND"
      | "UPSTREAM_ERROR";
    message: string;
  };
}
