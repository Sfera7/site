import { ProfileHeader } from "@/components/profile-header";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE_NAME } from "@/lib/site";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px] dark:bg-violet-500/25" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-sky-400/15 blur-[120px]" />
      </div>

      <div className="absolute right-4 top-4 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md space-y-8">
        <ProfileHeader />
        <SocialLinks />
      </div>

      <footer className="mt-12 text-center text-xs text-zinc-400 dark:text-zinc-600">
        © {new Date().getFullYear()} {SITE_NAME}
      </footer>
    </main>
  );
}
