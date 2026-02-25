import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

type CountTokensRequest = {
  anthropicModel: string;
  openaiModel: string;
  messages: { role: "user"; content: string }[];
};

type OpenAIInputTokenResponse = {
  input_tokens?: number;
  error?: { message?: string } | string;
};

const ANTHROPIC_MESSAGE_OVERHEAD_TOKENS = 7;
const OPENAI_INPUT_WRAPPER_OVERHEAD_TOKENS = 6;

async function countOpenAIInputTokens(
  apiKey: string,
  model: string,
  input: string,
) {
  const response = await fetch("https://api.openai.com/v1/responses/input_tokens", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, input }),
  });

  const body = (await response.json().catch(() => null)) as OpenAIInputTokenResponse | null;
  if (!response.ok) {
    const message =
      typeof body?.error === "string"
        ? body.error
        : body?.error?.message ??
          `OpenAI token count request failed with HTTP ${response.status}`;
    throw new Error(message);
  }

  if (typeof body?.input_tokens !== "number") {
    throw new Error("OpenAI token count response missing input_tokens");
  }

  return body.input_tokens;
}

export async function POST(request: Request) {
  try {
    const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
    if (!anthropicApiKey) {
      throw new Error("ANTHROPIC_API_KEY is not configured");
    }

    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }

    const { anthropicModel, openaiModel, messages } =
      (await request.json()) as CountTokensRequest;
    if (!anthropicModel || !openaiModel) {
      throw new Error("Both anthropicModel and openaiModel are required");
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error("messages must be a non-empty array");
    }

    const anthropicClient = new Anthropic({ apiKey: anthropicApiKey });
    const openaiInput = messages.map((message) => message.content).join("\n");

    const [claudeResult, gptRawInputTokens] = await Promise.all([
      anthropicClient.messages.countTokens({
        model: anthropicModel,
        messages,
      }),
      countOpenAIInputTokens(openaiApiKey, openaiModel, openaiInput),
    ]);

    const claudeInputTokens = Math.max(
      0,
      claudeResult.input_tokens - ANTHROPIC_MESSAGE_OVERHEAD_TOKENS,
    );
    const gptTextTokens = Math.max(
      0,
      gptRawInputTokens - OPENAI_INPUT_WRAPPER_OVERHEAD_TOKENS,
    );
    return Response.json({
      claude_input_tokens: claudeInputTokens,
      gpt_input_tokens: gptTextTokens,
      difference: claudeInputTokens - gptTextTokens,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Token count error:", message);
    return Response.json({ error: message }, { status: 500 });
  }
}
