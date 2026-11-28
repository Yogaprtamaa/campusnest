import { cn } from "@/lib/cn";

type IllustrationProps = {
  className?: string;
};

export function RoomIllustration({
  variant,
  className,
}: IllustrationProps & { variant: "class" | "lab" | "meeting" }) {
  if (variant === "lab") {
    return (
      <svg
        viewBox="0 0 200 140"
        aria-hidden="true"
        focusable="false"
        className={cn("h-auto", className ?? "w-full")}
      >
        <rect width="200" height="140" rx="26" className="fill-mist-100" />
        <circle cx="34" cy="28" r="17" className="fill-sun-100" />

        <rect x="38" y="44" width="52" height="36" rx="6" className="fill-surface stroke-lilac-500" strokeWidth="3" />
        <rect x="45" y="51" width="38" height="22" rx="3" className="fill-lilac-500" />
        <rect x="59" y="80" width="10" height="8" className="fill-ink-900" />

        <rect x="104" y="44" width="52" height="36" rx="6" className="fill-surface stroke-brand-500" strokeWidth="3" />
        <rect x="111" y="51" width="38" height="22" rx="3" className="fill-brand-500" />
        <rect x="125" y="80" width="10" height="8" className="fill-ink-900" />

        <rect x="30" y="92" width="140" height="10" rx="5" className="fill-brand-700" />
        <rect x="40" y="102" width="6" height="16" rx="3" className="fill-brand-900" />
        <rect x="154" y="102" width="6" height="16" rx="3" className="fill-brand-900" />

        <rect x="62" y="76" width="22" height="14" rx="7" className="fill-brand-500" />
        <rect x="120" y="76" width="22" height="14" rx="7" className="fill-lilac-500" />

        <rect x="160" y="58" width="24" height="54" rx="7" className="fill-brand-900" />
        <circle cx="172" cy="70" r="3" className="fill-accent-yellow" />
        <circle cx="172" cy="80" r="3" className="fill-mint-200" />
        <rect x="166" y="90" width="12" height="4" rx="2" className="fill-cream-50" />
        <rect x="166" y="98" width="12" height="4" rx="2" className="fill-cream-50" />
      </svg>
    );
  }

  if (variant === "meeting") {
    return (
      <svg
        viewBox="0 0 200 140"
        aria-hidden="true"
        focusable="false"
        className={cn("h-auto", className ?? "w-full")}
      >
        <rect width="200" height="140" rx="26" className="fill-peach-100" />
        <circle cx="164" cy="28" r="18" className="fill-sun-100" />

        <rect x="112" y="24" width="60" height="42" rx="6" className="fill-surface stroke-brand-700" strokeWidth="3" />
        <rect x="121" y="34" width="30" height="5" rx="2.5" className="fill-brand-500" />
        <rect x="121" y="45" width="40" height="5" rx="2.5" className="fill-brand-100" />
        <rect x="121" y="56" width="24" height="4" rx="2" className="fill-brand-100" />

        <ellipse cx="88" cy="104" rx="58" ry="19" className="fill-brand-700" />
        <ellipse cx="88" cy="99" rx="51" ry="14" className="fill-cream-50" />
        <ellipse cx="88" cy="99" rx="36" ry="9" className="fill-mint-100" />

        <rect x="30" y="84" width="20" height="15" rx="7" className="fill-lilac-500" />
        <rect x="126" y="84" width="20" height="15" rx="7" className="fill-brand-500" />
        <rect x="58" y="118" width="20" height="13" rx="6" className="fill-brand-500" />
        <rect x="104" y="118" width="20" height="13" rx="6" className="fill-lilac-500" />

        <path d="M28 64c-5-3-8-9-7-15 6 1 11 5 13 11" className="fill-brand-500" />
        <rect x="22" y="74" width="18" height="18" rx="5" className="fill-brand-700" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 140"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full", className)}
    >
      <rect width="200" height="140" rx="26" className="fill-mint-100" />
      <circle cx="162" cy="26" r="18" className="fill-sun-100" />

      <rect x="58" y="18" width="86" height="50" rx="7" className="fill-surface stroke-brand-700" strokeWidth="3" />
      <rect x="69" y="29" width="42" height="6" rx="3" className="fill-brand-500" />
      <rect x="69" y="41" width="56" height="6" rx="3" className="fill-brand-100" />
      <rect x="69" y="53" width="30" height="5" rx="2.5" className="fill-brand-100" />

      <circle cx="42" cy="48" r="9" className="fill-lilac-500" />
      <rect x="33" y="59" width="18" height="28" rx="9" className="fill-brand-700" />

      <rect x="34" y="98" width="132" height="10" rx="5" className="fill-brand-700" />
      <rect x="42" y="108" width="6" height="14" rx="3" className="fill-brand-900" />
      <rect x="152" y="108" width="6" height="14" rx="3" className="fill-brand-900" />

      <rect x="56" y="82" width="22" height="14" rx="7" className="fill-brand-500" />
      <rect x="90" y="82" width="22" height="14" rx="7" className="fill-lilac-500" />
      <rect x="124" y="82" width="22" height="14" rx="7" className="fill-brand-500" />

      <path d="M172 72c-5-3-8-9-7-15 6 1 11 5 13 11" className="fill-brand-500" />
      <rect x="166" y="82" width="18" height="18" rx="5" className="fill-brand-700" />
    </svg>
  );
}

export function TrophyIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={cn(className ?? "size-20")}
    >
      <circle cx="60" cy="60" r="48" className="fill-sun-100" />
      <path
        d="M40 30h40v14a20 20 0 0 1-40 0V30Z"
        className="fill-accent-yellow stroke-brand-900"
        strokeWidth="3"
      />
      <path
        d="M40 34H30v6c0 8 6 14 14 14M80 34h10v6c0 8-6 14-14 14"
        fill="none"
        className="stroke-brand-900"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="56" y="62" width="8" height="14" className="fill-brand-900" />
      <rect x="42" y="76" width="36" height="10" rx="5" className="fill-brand-900" />
      <path
        d="M28 22l6-6M92 22l-6-6M60 12v-6"
        className="stroke-lilac-500"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="22" cy="44" r="3" className="fill-lilac-500" />
      <circle cx="98" cy="48" r="3" className="fill-brand-500" />
    </svg>
  );
}

export function AvatarIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cn(className ?? "size-10")}
    >
      <circle cx="32" cy="32" r="32" className="fill-mint-100" />
      <circle cx="32" cy="25" r="11" className="fill-brand-900" />
      <path d="M12 60c2-14 10-20 20-20s18 6 20 20" className="fill-brand-700" />
      <circle cx="28" cy="25" r="1.6" className="fill-cream-50" />
      <circle cx="36" cy="25" r="1.6" className="fill-cream-50" />
      <path
        d="M28 31c2 2 6 2 8 0"
        fill="none"
        className="stroke-cream-50"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 18c2-6 8-9 14-7 4 1 7 4 8 8-4-1-8 0-11 2-4-3-8-3-11-3Z"
        className="fill-brand-700"
      />
    </svg>
  );
}

export function BuildingIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 160"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full", className)}
    >
      <rect width="220" height="160" rx="32" className="fill-mint-100" />
      <circle cx="184" cy="34" r="20" className="fill-sun-100" />
      <rect x="44" y="48" width="132" height="94" rx="14" className="fill-surface stroke-brand-700" strokeWidth="4" />
      <rect x="62" y="66" width="26" height="20" rx="5" className="fill-brand-100" />
      <rect x="98" y="66" width="26" height="20" rx="5" className="fill-mist-100" />
      <rect x="134" y="66" width="26" height="20" rx="5" className="fill-brand-100" />
      <rect x="62" y="96" width="26" height="20" rx="5" className="fill-mist-100" />
      <rect x="134" y="96" width="26" height="20" rx="5" className="fill-mist-100" />
      <rect x="96" y="96" width="30" height="46" rx="6" className="fill-brand-700" />
      <circle cx="118" cy="120" r="2.5" className="fill-accent-yellow" />
      <path d="M36 142h150" className="stroke-brand-900" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M184 58c-8 0-14 6-14 14 0 10 14 22 14 22s14-12 14-22c0-8-6-14-14-14Z"
        className="fill-lilac-500"
      />
      <circle cx="184" cy="72" r="4.5" className="fill-surface" />
    </svg>
  );
}
