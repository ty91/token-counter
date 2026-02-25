type TokenMetricsProps = {
  claudeTokens: number | null;
  gptTokens: number | null;
  difference: number | null;
  characters: number;
  loading: boolean;
};

function formatDifference(value: number | null) {
  if (value === null) return "0";
  return `${value > 0 ? "+" : ""}${value.toLocaleString()}`;
}

function TokenMetrics({
  claudeTokens,
  gptTokens,
  difference,
  characters,
  loading,
}: TokenMetricsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col items-center justify-center text-center space-y-3 transition-colors duration-300">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
            Claude Text Tokens
          </span>
          <div className="h-10 flex items-center justify-center">
            {loading ? (
              <div className="w-5 h-5 border-2 border-zinc-300 dark:border-zinc-700 border-t-zinc-900 dark:border-t-zinc-100 rounded-full animate-spin" />
            ) : (
              <span className="text-3xl font-light tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                {claudeTokens !== null ? claudeTokens.toLocaleString() : "0"}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col items-center justify-center text-center space-y-3 transition-colors duration-300">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
            GPT Text Tokens
          </span>
          <div className="h-10 flex items-center justify-center">
            {loading ? (
              <div className="w-5 h-5 border-2 border-zinc-300 dark:border-zinc-700 border-t-zinc-900 dark:border-t-zinc-100 rounded-full animate-spin" />
            ) : (
              <span className="text-3xl font-light tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                {gptTokens !== null ? gptTokens.toLocaleString() : "0"}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col items-center justify-center text-center space-y-2 transition-colors duration-300">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
          Difference (Claude - GPT)
        </span>
        <span className="text-2xl font-light tabular-nums tracking-tight text-zinc-700 dark:text-zinc-300">
          {formatDifference(difference)}
        </span>
      </div>

      <div className="p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/50 bg-white dark:bg-transparent flex flex-col items-center justify-center text-center space-y-2 transition-colors duration-300">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
          Characters
        </span>
        <span className="text-2xl font-light tabular-nums tracking-tight text-zinc-600 dark:text-zinc-400">
          {characters.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default TokenMetrics;
