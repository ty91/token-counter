"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { countTokens } from "../lib/api";
import TokenMetrics from "./TokenMetrics";

const MODELS = [
  { id: "claude-opus-4-6", label: "Claude Opus 4.6" },
  { id: "claude-sonnet-4-6", label: "Claude Sonnet 4.6" },
  { id: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
  { id: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
  { id: "claude-opus-4-5", label: "Claude Opus 4.5" },
] as const;

const OVERHEAD_TOKENS = 7;
const DEBOUNCE_MS = 500;

function TokenizerInput() {
  const [model, setModel] = useState<string>(MODELS[0].id);
  const [systemPrompt, setSystemPrompt] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [tokens, setTokens] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchTokens = useCallback(
    async (msg: string, sys: string, mdl: string) => {
      if (!msg && !sys) {
        setTokens(null);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result = await countTokens({
          model: mdl,
          ...(sys ? { system: sys } : {}),
          messages: [{ role: "user", content: msg || " " }],
        });

        setTokens(Math.max(0, result.input_tokens - OVERHEAD_TOKENS));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to count tokens");
        setTokens(null);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(
      () => fetchTokens(userMessage, systemPrompt, model),
      DEBOUNCE_MS,
    );
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [userMessage, systemPrompt, model, fetchTokens]);

  const characters = userMessage.length + systemPrompt.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-8 space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm border border-red-100 dark:border-red-900/30">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <label htmlFor="model" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Model
          </label>
          <div className="relative">
            <select
              id="model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full appearance-none rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 px-4 py-3.5 pr-10 text-sm outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-200"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="system" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              System Prompt
            </label>
            <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium tracking-wide uppercase">Optional</span>
          </div>
          <textarea
            id="system"
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            placeholder="You are a helpful assistant..."
            rows={3}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3.5 text-sm font-mono leading-relaxed outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all duration-200 resize-y placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
          />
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
          tokens={tokens}
          characters={characters}
          loading={loading}
        />
        <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed text-center lg:text-left">
          Token counts are estimated by the Anthropic API and update automatically after you pause typing.
        </p>
      </div>
    </div>
  );
}

export default TokenizerInput;
