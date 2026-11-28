import { cn } from "@/lib/cn";

export function Mascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label="Maskot CampusNest: sarang dengan dua telur dan penanda lokasi"
      className={cn(className ?? "size-24")}
    >
      <ellipse cx="58" cy="88" rx="40" ry="20" className="fill-brand-700" />
      <ellipse cx="58" cy="79" rx="31" ry="14" className="fill-brand-900" />
      <ellipse cx="46" cy="70" rx="11" ry="14" className="fill-cream-50" />
      <ellipse cx="66" cy="68" rx="11" ry="14" className="fill-cream-100" />
      <circle cx="90" cy="34" r="15" className="fill-accent-yellow" />
      <path
        d="M90 25c-4.7 0-8.5 3.8-8.5 8.5 0 6 8.5 13.5 8.5 13.5s8.5-7.5 8.5-13.5C98.5 28.8 94.7 25 90 25Z"
        className="fill-brand-900"
      />
      <circle cx="90" cy="34" r="2.6" className="fill-accent-yellow" />
      <path
        d="M25 58c-6.5-4-10-11.5-9-19 8.5 1 15 6.5 17 14"
        className="fill-brand-500"
      />
    </svg>
  );
}
