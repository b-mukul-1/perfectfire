import { Zap } from "lucide-react";

/**
 * Renders fire classes as compact, colour-coded label badges — the same
 * visual language printed on extinguisher bodies — instead of text chips.
 */
const CLASS_STYLES: Record<string, { bg: string; name: string }> = {
  A: { bg: "bg-[#15803D]", name: "Class A: ordinary combustibles" },
  B: { bg: "bg-[#C62828]", name: "Class B: flammable liquids" },
  C: { bg: "bg-[#1D4ED8]", name: "Class C: flammable gases" },
  D: { bg: "bg-[#A16207]", name: "Class D: metal fires" },
  F: { bg: "bg-[#27272A]", name: "Class F: cooking oils" },
};

export function parseFireClasses(fireClasses: string[]) {
  const letters = new Set<string>();
  let electrical = false;
  for (const entry of fireClasses) {
    for (const match of entry.matchAll(/Class\s+([A-F])/gi)) {
      letters.add(match[1].toUpperCase());
    }
    if (/electric/i.test(entry)) electrical = true;
  }
  return { letters: [...letters].sort(), electrical };
}

export function FireClassBadges({
  fireClasses,
  size = "md",
}: {
  fireClasses: string[];
  size?: "sm" | "md";
}) {
  const { letters, electrical } = parseFireClasses(fireClasses);
  const box = size === "sm" ? "h-6 min-w-6 text-xs" : "h-7 min-w-7 text-sm";

  return (
    <ul className="flex flex-wrap items-center gap-1.5" aria-label="Suitable fire classes">
      {letters.map((letter) => {
        const style = CLASS_STYLES[letter];
        return (
          <li
            key={letter}
            title={style?.name}
            className={`${box} ${style?.bg ?? "bg-[#526171]"} inline-flex items-center justify-center rounded-[3px] px-1 font-display font-bold text-white`}
          >
            <span aria-hidden="true">{letter}</span>
            <span className="sr-only">{style?.name ?? `Class ${letter}`}</span>
          </li>
        );
      })}
      {electrical && (
        <li
          title="Safe on electrical equipment"
          className={`${box} inline-flex items-center justify-center rounded-[3px] bg-[#FACC15] px-1 text-[#101C2C]`}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">Safe on electrical equipment</span>
        </li>
      )}
    </ul>
  );
}
