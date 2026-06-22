import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-6 py-10 lg:pl-[17rem] lg:pr-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 font-mono text-[11px] text-slatedim sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind.</p>
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          all systems operational
        </p>
      </div>
    </footer>
  );
}
