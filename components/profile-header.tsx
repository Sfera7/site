import { Sparkles } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export function ProfileHeader() {
  return (
    <header className="text-center">
      <div className="relative mx-auto h-24 w-24 rounded-[28px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-sky-400 p-[2px] shadow-xl shadow-violet-500/20">
        <div className="flex h-full w-full items-center justify-center rounded-[26px] bg-white text-3xl font-black tracking-tight text-zinc-900 dark:bg-zinc-950 dark:text-white">
          S7
        </div>
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
        <Sparkles size={12} />
        Links oficiais
      </div>

      <h1 className="mt-4 bg-gradient-to-r from-violet-700 via-fuchsia-600 to-sky-600 bg-clip-text text-4xl font-black tracking-tight text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-sky-300">
        {SITE_NAME}
      </h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        {SITE_TAGLINE}
      </p>
    </header>
  );
}
