import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

type CountTokensRequest = {
  model: string;
  system?: string;
  messages: Anthropic.MessageCreateParams["messages"];
};

export async function POST(request: Request) {
  try {
    const { model, system, messages } =
      (await request.json()) as CountTokensRequest;
    const result = await client.messages.countTokens({
      model,
      messages,
      ...(system ? { system } : {}),
    });
    return Response.json({ input_tokens: result.input_tokens });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Token count error:", message);
    return Response.json({ error: message }, { status: 500 });
  }
}
