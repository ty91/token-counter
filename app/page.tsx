import TokenizerInput from "../components/TokenizerInput";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4 max-w-2xl animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Token Counter
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl leading-relaxed">
          Realtime token estimation for Claude models. Instantly test your prompts and inputs without leaving the workspace.
        </p>
      </div>
      <div className="animate-fade-in animation-delay-150">
        <TokenizerInput />
      </div>
    </div>
  );
}
