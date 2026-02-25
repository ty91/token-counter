# Token Counter (Next.js)

A unified Next.js app that provides:

- a frontend for comparing Claude and GPT prompt tokens
- a backend API route that calls Anthropic `messages.countTokens` and OpenAI `responses/input_tokens`

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Add environment variables:
   ```bash
   cp .env.example .env
   ```
3. Set `ANTHROPIC_API_KEY` and `OPENAI_API_KEY` in `.env`.

## Development

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Production

```bash
pnpm build
pnpm start
```

## API

`POST /api/count-tokens`

Request body:

```json
{
  "anthropicModel": "claude-sonnet-4-6",
  "openaiModel": "gpt-5.2",
  "messages": [{ "role": "user", "content": "Hello" }]
}
```

Response body:

```json
{
  "claude_input_tokens": 123,
  "gpt_input_tokens": 115,
  "difference": 8
}
```

`claude_input_tokens` subtracts a fixed Claude message-wrapper overhead (`-7`), and `gpt_input_tokens` subtracts OpenAI responses wrapper overhead (`-6`).
