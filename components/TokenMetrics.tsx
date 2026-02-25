type TokenMetricsProps = {
  tokens: number | null;
  characters: number;
  loading: boolean;
};

function TokenMetrics({ tokens, characters, loading }: TokenMetricsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 flex flex-col items-center justify-center text-center space-y-3 transition-colors duration-300">
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 dark:text-zinc-500">
          Estimated Tokens
        </span>
        <div className="h-16 flex items-center justify-center">
          {loading ? (
            <div className="w-6 h-6 border-2 border-zinc-300 dark:border-zinc-700 border-t-zinc-900 dark:border-t-zinc-100 rounded-full animate-spin" />
          ) : (
            <span className="text-5xl font-light tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
              {tokens !== null ? tokens.toLocaleString() : "0"}
            </span>
          )}
        </div>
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
