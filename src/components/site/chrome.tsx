import Link from "next/link";
import { profile } from "../profile";
import { BackToTop, ThemeToggle } from "./client";
import { dim, quiet, rule } from "./styles";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <Link
        href="/"
        aria-label={`${profile.name}, home`}
        className="flex items-center gap-4"
      >
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-stone-700/70 bg-white/3 text-xs font-medium light:border-stone-300/75 light:bg-black/2.5"
        >
          {profile.initials}
        </span>
        <span className="flex flex-col leading-tight">
          <strong className="font-medium">{profile.name}</strong>
          <span className={`mt-0.5 ${dim}`}>{profile.tagline}</span>
        </span>
      </Link>
      <ThemeToggle />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer
      className={`mt-auto flex flex-wrap justify-between gap-x-6 gap-y-3 border-t pt-6 text-xs ${rule}`}
    >
      <span className={dim}>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </span>
      <nav aria-label="Elsewhere" className="flex flex-wrap gap-5">
        <ExternalLink href={profile.github} className={quiet}>
          GitHub
        </ExternalLink>
        <ExternalLink href={profile.linkedin} className={quiet}>
          LinkedIn
        </ExternalLink>
        <ExternalLink href={profile.company} className={quiet}>
          C12
        </ExternalLink>
        <BackToTop className={quiet} />
      </nav>
    </footer>
  );
}

export function ExternalLink(props: React.ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
