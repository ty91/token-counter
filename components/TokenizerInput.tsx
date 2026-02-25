"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { countTokens } from "../lib/api";
import TokenMetrics from "./TokenMetrics";

const CLAUDE_MODELS = [
  { id: "claude-opus-4-6", label: "Claude Opus 4.6" },
  { id: "claude-sonnet-4-6", label: "Claude Sonnet 4.6" },
  { id: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
  { id: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
  { id: "claude-opus-4-5", label: "Claude Opus 4.5" },
] as const;

const GPT_MODELS = [
  { id: "gpt-5.2", label: "GPT-5.2" },
  { id: "gpt-5", label: "GPT-5" },
  { id: "gpt-5-mini", label: "GPT-5 mini" },
  { id: "gpt-5-nano", label: "GPT-5 nano" },
] as const;

const DEBOUNCE_MS = 500;

type TokenComparison = {
  claudeTokens: number;
  gptTokens: number;
  difference: number;
};

function TokenizerInput() {
  const [anthropicModel, setAnthropicModel] = useState<string>(CLAUDE_MODELS[0].id);
  const [openaiModel, setOpenaiModel] = useState<string>(GPT_MODELS[0].id);
  const [userMessage, setUserMessage] = useState("");
  const [comparison, setComparison] = useState<TokenComparison | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchTokens = useCallback(
    async (msg: string, claudeModel: string, gptModel: string) => {
      if (!msg) {
        setComparison(null);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result = await countTokens({
          anthropicModel: claudeModel,
          openaiModel: gptModel,
          messages: [{ role: "user", content: msg || " " }],
        });

        setComparison({
          claudeTokens: result.claude_input_tokens,
          gptTokens: result.gpt_input_tokens,
          difference: result.difference,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to count tokens");
        setComparison(null);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(
      () => fetchTokens(userMessage, anthropicModel, openaiModel),
      DEBOUNCE_MS,
    );
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [userMessage, anthropicModel, openaiModel, fetchTokens]);

  const characters = userMessage.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-8 space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm border border-red-100 dark:border-red-900/30">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label htmlFor="anthropic-model" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Claude Model
            </label>
            <div className="relative">
              <select
                id="anthropic-model"
                value={anthropicModel}
                onChange={(e) => setAnthropicModel(e.target.value)}
                className="w-full appearance-none rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 px-4 py-3.5 pr-10 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-200"
              >
                {CLAUDE_MODELS.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="openai-model" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              GPT Model
            </label>
            <div className="relative">
              <select
                id="openai-model"
                value={openaiModel}
                onChange={(e) => setOpenaiModel(e.target.value)}
                className="w-full appearance-none rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 px-4 py-3.5 pr-10 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-200"
              >
                {GPT_MODELS.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label htmlFor="message" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            User Message
          </label>
          <textarea
            id="message"
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Type or paste your content here..."
            rows={12}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3.5 text-sm font-mono leading-relaxed outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-200 resize-y placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
          />
        </div>
      </div>

      <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
        <TokenMetrics
          claudeTokens={comparison?.claudeTokens ?? null}
          gptTokens={comparison?.gptTokens ?? null}
          difference={comparison?.difference ?? null}
          characters={characters}
          loading={loading}
        />
        <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed text-center lg:text-left">
          Token counts are estimated by Anthropic and OpenAI APIs and update automatically after you pause typing.
        </p>
      </div>
    </div>
  );
}

export default TokenizerInput;
