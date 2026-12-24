import { Play } from "lucide-react";

/** A link to the recording of a live round on YouTube, set in the mono label style under a timeline entry. */
export default function WatchLink({ href, label = "Watch the round" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="label mt-[0.618rem] inline-flex min-h-6 items-center gap-[0.382rem] uppercase text-orange transition-opacity hover:opacity-75"
    >
      <Play className="size-3" aria-hidden /> {label}
      <span className="sr-only"> (opens YouTube)</span>
    </a>
  );
}
