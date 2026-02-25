# Token Counter (Next.js)

A unified Next.js app that provides:

- a frontend for counting Claude prompt tokens
- a backend API route that calls Anthropic `messages.countTokens`

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Add environment variables:
   ```bash
   cp .env.example .env
   ```
3. Set `ANTHROPIC_API_KEY` in `.env`.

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
  "model": "claude-sonnet-4-6",
  "system": "optional",
  "messages": [{ "role": "user", "content": "Hello" }]
}
```

Response body:

```json
{
  "input_tokens": 123
}
```
